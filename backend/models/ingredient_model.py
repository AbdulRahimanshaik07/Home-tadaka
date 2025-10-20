from typing import Dict, Any, Optional, List
from bson import ObjectId
from ..database import get_collection


COLLECTION_NAME = "ingredients"


def create_ingredient(data: Dict[str, Any]) -> str:
    doc = {
        "name": data.get("name"),
        "category": data.get("category"),
        "price": data.get("price", 0),
        "stock": data.get("stock", 0),
        "source": data.get("source"),
        "nutrition": data.get("nutrition", {}),
    }
    result = get_collection(COLLECTION_NAME).insert_one(doc)
    return str(result.inserted_id)


def get_ingredient_by_id(ingredient_id: str) -> Optional[Dict[str, Any]]:
    return get_collection(COLLECTION_NAME).find_one({"_id": ObjectId(ingredient_id)})


def list_ingredients(limit: int = 200) -> List[Dict[str, Any]]:
    return list(get_collection(COLLECTION_NAME).find().limit(limit))


def update_ingredient(ingredient_id: str, updates: Dict[str, Any]) -> int:
    result = get_collection(COLLECTION_NAME).update_one(
        {"_id": ObjectId(ingredient_id)}, {"$set": updates}
    )
    return result.modified_count


def delete_ingredient(ingredient_id: str) -> int:
    result = get_collection(COLLECTION_NAME).delete_one({"_id": ObjectId(ingredient_id)})
    return result.deleted_count


