import os
from collections.abc import Generator
from datetime import date
from pathlib import Path
from typing import Literal

from dotenv import load_dotenv
from fastapi import Depends, FastAPI, HTTPException, Query, Response, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, ConfigDict, field_validator, model_validator
from sqlalchemy import Boolean, Integer, String, create_engine
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column, sessionmaker


BASE_DIR = Path(__file__).resolve().parent
ENV_PATH = BASE_DIR / ".env.local"
load_dotenv(ENV_PATH)

DATABASE_URL = os.getenv("DATABASE_URL")
FRONTEND_URL = os.getenv("FRONTEND_URL")

if not DATABASE_URL:
    raise RuntimeError("DATABASE_URL 환경변수가 필요합니다.")

if not FRONTEND_URL:
    raise RuntimeError("FRONTEND_URL 환경변수가 필요합니다.")

# 상대 경로로 설정한 SQLite 파일은 backend 폴더 안에 생성되도록 보정합니다.
if DATABASE_URL.startswith("sqlite:///./"):
    database_file = DATABASE_URL.removeprefix("sqlite:///./")
    DATABASE_URL = f"sqlite:///{(BASE_DIR / database_file).as_posix()}"


connect_args = (
    {"check_same_thread": False}
    if DATABASE_URL.startswith("sqlite")
    else {}
)

engine = create_engine(DATABASE_URL, connect_args=connect_args)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


class Base(DeclarativeBase):
    pass


class Todo(Base):
    __tablename__ = "todos"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    text: Mapped[str] = mapped_column(String(80), nullable=False)
    completed: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    date: Mapped[str] = mapped_column(String(10), nullable=False, index=True)


class TodoCreate(BaseModel):
    text: str
    date: str

    @field_validator("text")
    @classmethod
    def validate_text(cls, value: str) -> str:
        text = value.strip()

        if not text:
            raise ValueError("할 일을 입력해주세요.")

        if len(text) > 80:
            raise ValueError("할 일은 80자 이하로 입력해주세요.")

        return text

    @field_validator("date")
    @classmethod
    def validate_date(cls, value: str) -> str:
        try:
            date.fromisoformat(value)
        except ValueError as error:
            raise ValueError("날짜는 YYYY-MM-DD 형식이어야 합니다.") from error

        return value


class TodoUpdate(BaseModel):
    text: str | None = None
    completed: bool | None = None
    date: str | None = None

    @field_validator("text")
    @classmethod
    def validate_text(cls, value: str | None) -> str | None:
        if value is None:
            return value

        text = value.strip()

        if not text:
            raise ValueError("할 일을 입력해주세요.")

        if len(text) > 80:
            raise ValueError("할 일은 80자 이하로 입력해주세요.")

        return text

    @field_validator("date")
    @classmethod
    def validate_date(cls, value: str | None) -> str | None:
        if value is None:
            return value

        try:
            date.fromisoformat(value)
        except ValueError as error:
            raise ValueError("날짜는 YYYY-MM-DD 형식이어야 합니다.") from error

        return value

    @model_validator(mode="after")
    def check_update_value(self):
        if self.text is None and self.completed is None and self.date is None:
            raise ValueError("수정할 값을 한 개 이상 전달해주세요.")

        return self


class TodoResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    text: str
    completed: bool
    date: str


Base.metadata.create_all(bind=engine)

app = FastAPI(title="Todo API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_db() -> Generator[Session, None, None]:
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()


def get_todo_or_404(todo_id: int, db: Session) -> Todo:
    todo = db.get(Todo, todo_id)

    if todo is None:
        raise HTTPException(status_code=404, detail="Todo를 찾을 수 없습니다.")

    return todo


@app.get("/")
def root() -> dict[str, str]:
    return {"message": "Todo API is running"}


@app.get("/todos", response_model=list[TodoResponse])
def read_todos(
    filter_value: Literal["active", "completed"] | None = Query(
        default=None,
        alias="filter",
    ),
    search: str | None = Query(default=None, max_length=80),
    selected_date: str | None = Query(default=None, alias="date"),
    db: Session = Depends(get_db),
) -> list[Todo]:
    query = db.query(Todo)

    if filter_value == "active":
        query = query.filter(Todo.completed.is_(False))
    elif filter_value == "completed":
        query = query.filter(Todo.completed.is_(True))

    if search and search.strip():
        keyword = search.strip()
        query = query.filter(Todo.text.ilike(f"%{keyword}%"))

    if selected_date:
        try:
            date.fromisoformat(selected_date)
        except ValueError as error:
            raise HTTPException(
                status_code=422,
                detail="날짜는 YYYY-MM-DD 형식이어야 합니다.",
            ) from error

        query = query.filter(Todo.date == selected_date)

    return query.order_by(Todo.id.asc()).all()


@app.get("/todos/{todo_id}", response_model=TodoResponse)
def read_todo(todo_id: int, db: Session = Depends(get_db)) -> Todo:
    return get_todo_or_404(todo_id, db)


@app.post(
    "/todos",
    response_model=TodoResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_todo(todo_data: TodoCreate, db: Session = Depends(get_db)) -> Todo:
    todo = Todo(
        text=todo_data.text,
        completed=False,
        date=todo_data.date,
    )

    db.add(todo)
    db.commit()
    db.refresh(todo)

    return todo


@app.put("/todos/{todo_id}", response_model=TodoResponse)
def update_todo(
    todo_id: int,
    todo_data: TodoUpdate,
    db: Session = Depends(get_db),
) -> Todo:
    todo = get_todo_or_404(todo_id, db)
    update_data = todo_data.model_dump(exclude_none=True)

    for field, value in update_data.items():
        setattr(todo, field, value)

    db.commit()
    db.refresh(todo)

    return todo


@app.delete("/todos/{todo_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_todo(todo_id: int, db: Session = Depends(get_db)) -> Response:
    todo = get_todo_or_404(todo_id, db)

    db.delete(todo)
    db.commit()

    return Response(status_code=status.HTTP_204_NO_CONTENT)
