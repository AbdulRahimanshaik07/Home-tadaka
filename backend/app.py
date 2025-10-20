from flask import Flask
from flask import send_from_directory
from flask_cors import CORS
import os


def create_app() -> Flask:
    app = Flask(
        __name__,
        template_folder=os.path.join(os.path.dirname(__file__), "..", "frontend", "templates"),
        static_folder=os.path.join(os.path.dirname(__file__), "..", "frontend", "static"),
        static_url_path="/static",
    )

    # Secret key for flash messages and sessions
    app.config["SECRET_KEY"] = os.environ.get("SECRET_KEY", "dev-secret-key")

    # Allow local frontend access if needed
    CORS(app)

    # Register blueprints
    from .routes.general_routes import general_bp
    from .routes.customer_routes import customer_bp
    from .routes.chef_routes import chef_bp
    from .routes.mart_routes import mart_bp
    from .routes.chat_routes import chat_bp

    app.register_blueprint(general_bp)
    app.register_blueprint(customer_bp, url_prefix="/api")
    app.register_blueprint(chef_bp, url_prefix="/api")
    app.register_blueprint(mart_bp, url_prefix="/api")
    app.register_blueprint(chat_bp, url_prefix="/api")

    return app


# For `flask run`
app = create_app()


@app.route("/favicon.ico")
def favicon():
    return send_from_directory(app.static_folder, "favicon.ico", mimetype="image/vnd.microsoft.icon")


@app.route('/health')
def health():
    """Simple health endpoint for platform checks"""
    return {"status": "ok"}


