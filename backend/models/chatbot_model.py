import re
from typing import Dict, Any, List

# Static response database for the health and diet guide
RESPONSE_DATABASE = {
    # Allergy-related responses
    "allergy": {
        "chicken": {
            "response": "I understand you have a chicken allergy. Here are some safe and delicious alternatives from our menu: Dal Khichdi, Paneer Butter Masala, Vegetable Biryani, and Chana Masala. All our vegetarian options are completely chicken-free.",
            "suggestions": ["Dal Khichdi", "Paneer Butter Masala", "Vegetable Biryani", "Chana Masala"]
        },
        "seafood": {
            "response": "No worries about seafood allergies! We have plenty of safe options for you: Vegetable Korma, Paneer Tikka, Mushroom Masala, and Aloo Gobi. All our vegetarian dishes are seafood-free.",
            "suggestions": ["Vegetable Korma", "Paneer Tikka", "Mushroom Masala", "Aloo Gobi"]
        },
        "nuts": {
            "response": "I'll make sure to recommend nut-free options for you. Try our Jeera Rice, Butter Chicken (without garnish), Vegetable Curry, or Dal Makhani. We're careful about cross-contamination.",
            "suggestions": ["Jeera Rice", "Butter Chicken", "Vegetable Curry", "Dal Makhani"]
        },
        "dairy": {
            "response": "For dairy allergies, we have excellent vegan options: Vegan Chickpea Curry, Vegetable Biryani, Roti with Dal, and Chana Masala. All these dishes are completely dairy-free.",
            "suggestions": ["Vegan Chickpea Curry", "Vegetable Biryani", "Roti with Dal", "Chana Masala"]
        },
        "gluten": {
            "response": "We have great gluten-free options for you! Try our Rice-based dishes, Gluten-free Roti, Idli Sambar, or Vegetable Curry. All our rice-based meals are naturally gluten-free.",
            "suggestions": ["Rice-based dishes", "Gluten-free Roti", "Idli Sambar", "Vegetable Curry"]
        }
    },
    
    # Diet type responses
    "diet": {
        "vegetarian": {
            "response": "Perfect! We have amazing vegetarian options: Paneer Tikka Masala, Vegetable Biryani, Dal Makhani, and Aloo Gobi. All our vegetarian dishes are rich in protein and nutrients.",
            "suggestions": ["Paneer Tikka Masala", "Vegetable Biryani", "Dal Makhani", "Aloo Gobi"]
        },
        "vegan": {
            "response": "Great choice! Our vegan options include: Vegetable Curry, Chana Masala, Aloo Gobi, and Vegan Chickpea Curry. All plant-based and nutritious.",
            "suggestions": ["Vegetable Curry", "Chana Masala", "Aloo Gobi", "Vegan Chickpea Curry"]
        },
        "low-carb": {
            "response": "For low-carb diets, I recommend: Grilled Paneer Salad, Tandoori Chicken, Vegetable Stir-Fry, and Grilled Fish. These are high in protein and low in carbohydrates.",
            "suggestions": ["Grilled Paneer Salad", "Tandoori Chicken", "Vegetable Stir-Fry", "Grilled Fish"]
        },
        "keto": {
            "response": "Keto-friendly options include: Butter Chicken, Paneer Tikka, Spinach Mushroom Curry, and Grilled Fish. All high in healthy fats and low in carbs.",
            "suggestions": ["Butter Chicken", "Paneer Tikka", "Spinach Mushroom Curry", "Grilled Fish"]
        },
        "high-protein": {
            "response": "For high-protein needs, try: Chicken Tikka, Paneer Bhurji, Egg Curry, and Grilled Fish. These dishes will help with muscle recovery and growth.",
            "suggestions": ["Chicken Tikka", "Paneer Bhurji", "Egg Curry", "Grilled Fish"]
        }
    },
    
    # Health condition responses
    "health": {
        "diabetes": {
            "response": "For diabetes management, I recommend our low-glycemic meals: Dal Khichdi, Grilled Fish, Vegetable Stir-Fry, and Quinoa Salad. Chef Priya specializes in diabetic-friendly meals with balanced nutrients.",
            "suggestions": ["Dal Khichdi", "Grilled Fish", "Vegetable Stir-Fry", "Quinoa Salad"]
        },
        "hypertension": {
            "response": "For blood pressure management, try our low-sodium options: Steamed Fish with Herbs, Vegetable Curry (low-salt), and Grilled Chicken. Chef Ramesh creates excellent low-sodium dishes.",
            "suggestions": ["Steamed Fish with Herbs", "Vegetable Curry", "Grilled Chicken", "Quinoa Salad"]
        },
        "heart": {
            "response": "For heart health, I recommend Mediterranean-inspired dishes: Baked Salmon, Olive Oil Drizzle Salad, and Grilled Fish. Chef Anita specializes in heart-healthy meals rich in omega-3s.",
            "suggestions": ["Baked Salmon", "Olive Oil Drizzle Salad", "Grilled Fish", "Mediterranean Platter"]
        },
        "weight": {
            "response": "For weight management, try our calorie-controlled meals: Grilled Chicken Salad, Vegetable Stir-Fry, and Quinoa Bowl. Chef Vikram designs excellent weight-loss friendly options.",
            "suggestions": ["Grilled Chicken Salad", "Vegetable Stir-Fry", "Quinoa Bowl", "Grilled Fish"]
        },
        "fitness": {
            "response": "For fitness nutrition, I recommend high-protein meals: Chicken Tikka, Paneer Bhurji, and Grilled Fish. Chef Arjun prepares protein-rich meals perfect for muscle recovery.",
            "suggestions": ["Chicken Tikka", "Paneer Bhurji", "Grilled Fish", "Protein Bowl"]
        }
    },
    
    # General responses
    "general": {
        "greeting": {
            "response": "Hi! I'm your Home Tadaka health assistant. I can help you with meal recommendations based on your dietary needs, allergies, and health goals. What would you like to know?",
            "suggestions": ["I have a peanut allergy", "Looking for high-protein meals", "Recommend diabetic-friendly dishes", "What meals are good for heart health?"]
        },
        "chef": {
            "response": "Our specialized chefs include: Chef Priya (diabetic-friendly), Chef Ramesh (low-sodium), Chef Anita (heart-healthy), Chef Vikram (weight management), Chef Arjun (fitness nutrition), and Chef Meera (allergy specialist).",
            "suggestions": ["Chef Priya's diabetic meals", "Chef Ramesh's low-sodium dishes", "Chef Anita's heart-healthy options"]
        },
        "menu": {
            "response": "We offer specialized diet plans: Diabetes Management, Heart Health, Weight Management, Fitness Nutrition, and Balanced Wellness. Each plan is customized for your specific health needs.",
            "suggestions": ["Diabetes Management Plan", "Heart Health Plan", "Weight Management Plan", "Fitness Nutrition Plan"]
        }
    }
}

# Keywords for pattern matching
KEYWORD_PATTERNS = {
    "allergy": {
        "chicken": ["chicken", "poultry", "bird", "can't eat chicken", "allergic to chicken", "chicken allergy"],
        "seafood": ["seafood", "fish", "shrimp", "crab", "lobster", "salmon"],
        "nuts": ["nuts", "peanut", "almond", "walnut", "cashew"],
        "dairy": ["dairy", "milk", "cheese", "butter", "cream"],
        "gluten": ["gluten", "wheat", "bread", "pasta"]
    },
    "diet": {
        "vegetarian": ["vegetarian", "veggie", "no meat"],
        "vegan": ["vegan", "plant-based", "no animal"],
        "low-carb": ["low-carb", "low carb", "keto", "low carbohydrate"],
        "keto": ["keto", "ketogenic"],
        "high-protein": ["high-protein", "high protein", "protein", "muscle"]
    },
    "health": {
        "diabetes": ["diabetes", "diabetic", "blood sugar", "glucose"],
        "hypertension": ["hypertension", "blood pressure", "high blood pressure"],
        "heart": ["heart", "cardiac", "cardiovascular"],
        "weight": ["weight", "lose weight", "weight loss", "diet"],
        "fitness": ["fitness", "workout", "exercise", "muscle", "gym"]
    }
}

def get_chatbot_response(message: str) -> Dict[str, Any]:
    """
    Get static response for health and diet guidance based on message content
    """
    try:
        # Convert message to lowercase for pattern matching
        message_lower = message.lower().strip()
        
        # Check for allergy patterns FIRST (highest priority)
        for allergy_type, keywords in KEYWORD_PATTERNS["allergy"].items():
            # Check for any keyword match
            if any(keyword in message_lower for keyword in keywords):
                return {
                    "status": "success",
                    "response": RESPONSE_DATABASE["allergy"][allergy_type]["response"],
                    "suggestions": RESPONSE_DATABASE["allergy"][allergy_type]["suggestions"]
                }
        
        # Additional specific checks for common allergy phrases
        if any(phrase in message_lower for phrase in ["allergic to chicken", "chicken allergy", "can't eat chicken", "allergic to poultry"]):
            return {
                "status": "success",
                "response": RESPONSE_DATABASE["allergy"]["chicken"]["response"],
                "suggestions": RESPONSE_DATABASE["allergy"]["chicken"]["suggestions"]
            }
        
        # Check for diet type patterns
        for diet_type, keywords in KEYWORD_PATTERNS["diet"].items():
            if any(keyword in message_lower for keyword in keywords):
                return {
                    "status": "success",
                    "response": RESPONSE_DATABASE["diet"][diet_type]["response"],
                    "suggestions": RESPONSE_DATABASE["diet"][diet_type]["suggestions"]
                }
        
        # Check for health condition patterns
        for health_condition, keywords in KEYWORD_PATTERNS["health"].items():
            if any(keyword in message_lower for keyword in keywords):
                return {
                    "status": "success",
                    "response": RESPONSE_DATABASE["health"][health_condition]["response"],
                    "suggestions": RESPONSE_DATABASE["health"][health_condition]["suggestions"]
                }
        
        # Check for chef-related queries
        if any(word in message_lower for word in ["chef", "cook", "specialist"]):
            return {
                "status": "success",
                "response": RESPONSE_DATABASE["general"]["chef"]["response"],
                "suggestions": RESPONSE_DATABASE["general"]["chef"]["suggestions"]
            }
        
        # Check for menu/diet plan queries
        if any(word in message_lower for word in ["menu", "plan", "diet plan", "options"]):
            return {
                "status": "success",
                "response": RESPONSE_DATABASE["general"]["menu"]["response"],
                "suggestions": RESPONSE_DATABASE["general"]["menu"]["suggestions"]
            }
        
        # Check for greeting patterns (lowest priority)
        if any(word in message_lower for word in ["hello", "hi", "hey", "start", "help"]):
            return {
                "status": "success",
                "response": RESPONSE_DATABASE["general"]["greeting"]["response"],
                "suggestions": RESPONSE_DATABASE["general"]["greeting"]["suggestions"]
            }
        
        # Default response for unrecognized queries
        return {
            "status": "success",
            "response": "I'd be happy to help you with meal recommendations! You can ask me about allergies, dietary preferences (vegetarian, vegan, low-carb, etc.), or health conditions (diabetes, heart health, weight management). What specific dietary needs do you have?",
            "suggestions": ["I have a peanut allergy", "Looking for high-protein meals", "Recommend diabetic-friendly dishes", "What meals are good for heart health?"]
        }
            
    except Exception as e:
        print(f"Error in chatbot response: {str(e)}")
        return {
            "status": "error",
            "response": "I'm sorry, I encountered an error processing your request. Please try again.",
            "suggestions": []
        }

def extract_meal_suggestions(response: str) -> list:
    """
    Extract specific meal suggestions from the response
    Returns a list of suggested meal names
    """
    # TODO: Implement more sophisticated extraction
    # For now, look for common meal identifiers
    suggestions = []
    lines = response.split('\n')
    
    keywords = ['try', 'recommend', 'suggestion', 'option', 'dish', 'meal']
    for line in lines:
        line = line.lower()
        if any(keyword in line for keyword in keywords):
            suggestions.append(line.strip())
            
    return suggestions[:3]  # Return top 3 suggestions