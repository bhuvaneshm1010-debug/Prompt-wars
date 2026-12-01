from flask import Flask, render_template, jsonify, send_from_directory
import os

app = Flask(__name__)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
SAMPLE_DIR = os.path.join(BASE_DIR, "sample_data")


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/api/sample-geojson")
def sample_geojson():
    # Serves the bundled sample GeoJSON for download/demo.
    return send_from_directory(SAMPLE_DIR, "sample.geojson", as_attachment=False)


@app.route("/download/geojson")
def download_geojson():
    return send_from_directory(SAMPLE_DIR, "sample.geojson", as_attachment=True, download_name="detections.geojson")


@app.route("/download/csv")
def download_csv():
    return send_from_directory(SAMPLE_DIR, "detections.csv", as_attachment=True, download_name="detections.csv")


if __name__ == "__main__":
    # Run locally: python app.py
    app.run(debug=True, host="127.0.0.1", port=5000)
