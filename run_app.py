#!/usr/bin/env python3
"""
Launcher script for the Tadakah4 Flask application
"""

import sys
import os

# Add the current directory to Python path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

# Import and run the Flask app
from backend.app import app

if __name__ == "__main__":
    print("Starting Tadakah4 Flask Application...")
    print("Application will be available at: http://127.0.0.1:5000")
    print("Debug mode: ON")
    print("Press Ctrl+C to stop the server")
    print("-" * 50)
    
    app.run(
        host='127.0.0.1',
        port=5000,
        debug=True
    )
