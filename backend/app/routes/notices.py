from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Notice

router = APIRouter()

@router.get("/notices")
def get_notices(db: Session = Depends(get_db)):
    notices = db.query(Notice).order_by(Notice.created_at.desc()).all()

    return {
        "notices": [
            {
                "id": n.id,
                "title": n.title,
                "content": n.content,
                "created_at": n.created_at
            }
            for n in notices
        ]
    }
