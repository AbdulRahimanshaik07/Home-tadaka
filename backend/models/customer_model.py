from typing import Dict, Any, Optional, List
from bson import ObjectId
from ..database import get_collection


COLLECTION_NAME = "customers"


def create_customer(data: Dict[str, Any]) -> str:
    doc = {
        "name": data.get("name"),
        "email": data.get("email"),
        "preferences": data.get("preferences", {}),
        "subscription_type": data.get("subscription_type"),
        "created_at": data.get("created_at"),
    }
    result = get_collection(COLLECTION_NAME).insert_one(doc)
    return str(result.inserted_id)


def get_customer_by_id(customer_id: str) -> Optional[Dict[str, Any]]:
    return get_collection(COLLECTION_NAME).find_one({"_id": ObjectId(customer_id)})


def list_customers(limit: int = 50) -> List[Dict[str, Any]]:
    return list(get_collection(COLLECTION_NAME).find().limit(limit))


def update_customer(customer_id: str, updates: Dict[str, Any]) -> int:
    result = get_collection(COLLECTION_NAME).update_one(
        {"_id": ObjectId(customer_id)}, {"$set": updates}
    )
    return result.modified_count


def delete_customer(customer_id: str) -> int:
    result = get_collection(COLLECTION_NAME).delete_one({"_id": ObjectId(customer_id)})
    return result.deleted_count


