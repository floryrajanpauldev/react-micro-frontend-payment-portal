from sqlalchemy import Column, Integer, String, Numeric, Date
from database import Base


class Payment(Base):
    __tablename__ = "payments"

    id = Column(Integer, primary_key=True, index=True)
    payee_name = Column(String, nullable=False)
    amount = Column(Numeric(10, 2), nullable=False)
    payment_date = Column(Date, nullable=False)
    from_account = Column(String, nullable=False)