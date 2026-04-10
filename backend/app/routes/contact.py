from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.contact import ContactForm
from app.models import ContactMessage

router = APIRouter()

@router.post("/contact")
def submit_contact(form: ContactForm, db: Session = Depends(get_db)):
    
    new_message = ContactMessage(
        name=form.name,
        email=form.email,
        message=form.message
    )

    db.add(new_message)
    db.commit()
    db.refresh(new_message)

    return {
        "status": "success",
        "message": "Contact form submitted successfully",
        "id": new_message.id
    }
