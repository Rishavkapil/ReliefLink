import smtplib
from email.message import EmailMessage

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.config import settings
from app.database import get_db
from app.models import ContactMessage
from app.schemas import ContactRequest, ContactOut

router = APIRouter(prefix="/api/contact", tags=["contact"])


def send_email_notification(payload: ContactRequest) -> None:
    """Best-effort email notification. Silently skips if SMTP isn't configured
    so the contact form still works (message is always saved to the DB)."""
    if not settings.smtp_host:
        return

    msg = EmailMessage()
    msg["Subject"] = f"New ReliefLink contact message from {payload.name}"
    msg["From"] = settings.smtp_username or "no-reply@relieflink.org"
    msg["To"] = settings.contact_receiver_email
    msg["Reply-To"] = payload.email
    msg.set_content(f"From: {payload.name} <{payload.email}>\n\n{payload.message}")

    try:
        with smtplib.SMTP(settings.smtp_host, settings.smtp_port) as server:
            server.starttls()
            if settings.smtp_username:
                server.login(settings.smtp_username, settings.smtp_password)
            server.send_message(msg)
    except Exception:
        # Don't fail the request just because email delivery failed —
        # the message is already safely stored in the database.
        pass


@router.post("", response_model=ContactOut, status_code=201)
def create_contact_message(payload: ContactRequest, db: Session = Depends(get_db)):
    entry = ContactMessage(name=payload.name, email=payload.email, message=payload.message)
    db.add(entry)
    db.commit()
    db.refresh(entry)

    send_email_notification(payload)

    return entry
