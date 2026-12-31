from datetime import date
from decimal import Decimal
from pydantic import BaseModel, Field, ConfigDict


class PaymentCreate(BaseModel):
    payee_name: str
    amount: Decimal = Field(gt=0, le=100000, decimal_places=2)
    payment_date: date
    from_account: str


class PaymentResponse(PaymentCreate):
    model_config = ConfigDict(from_attributes=True)
    id: int