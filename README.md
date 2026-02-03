# TextUtils

TextUtils is a powerful React-based text utility application designed to help users manipulate and analyze text efficiently. With a clean, responsive user interface built using Tailwind CSS, it offers a variety of tools alongside a seamless dark/light mode experience.

## Features

### Text Manipulation
- **Convert to Uppercase**: Instantly transform all text to uppercase.
- **Convert to Lowercase**: Instantly transform all text to lowercase.
- **Title Case**: Capitalize the first letter of every word (e.g., "hello world" -> "Hello World").
- **Sentence Case**: Capitalize the first letter of sentences.
- **Remove Extra Spaces**: Clean up text by removing unnecessary multiple spaces.
- **Clear Text**: Quickly reset the text area.

### Clipboard & Sharing
- **Copy to Clipboard**: One-click button to copy processed text to your clipboard.

### Text Analysis
- **Word Counter**: Live count of words in your text.
- **Character Counter**: Live count of characters.
- **Reading Time Estimator**: Estimates how long it will take to read the text.
- **Text Preview**: Real-time preview of your text content.

### Accessibility & Utilities
- **Dark/Light Mode**: Toggle between a light and dark theme for reading comfort.
- **Text-to-Speech**: Listen to your text using the "Speak" feature.
- **Speech-to-Text**: Dictate text directly into the app using "Listen".
- **Local Storage Support**: Your text is automatically saved to your browser's local storage, so you don't lose your work on refresh.

## Tech Stack

- **[React](https://reactjs.org/)**: A JavaScript library for building user interfaces.
- **[Vite](https://vitejs.dev/)**: Next Generation Frontend Tooling for fast development and building.
- **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework for rapid UI development.

## Getting Started

Follow these steps to get the project running on your local machine.

### Prerequisites

Ensure you have Node.js installed.

### Installation

1.  Clone the repository or navigate to the project directory:
    ```bash
    cd text-utils
    ```

2.  Install the dependencies:
    ```bash
    npm install
    ```

### Running the Application

To start the development server:

```bash
npm run dev
```

Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`).

### Building for Production

To build the app for production:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Project Structure

```
text-utils/
├── src/
│   ├── components/
│   │   ├── Alert.jsx        # Notification component for user feedback
│   │   ├── Navbar.jsx       # Navigation bar with Dark Mode toggle
│   │   └── TextForm.jsx     # Main text manipulation and analysis component
│   ├── App.jsx              # Main application root
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles and Tailwind directives
├── index.html               # HTML template
├── package.json             # Project dependencies and scripts
└── vite.config.js           # Vite configuration
```

## License

This project is open-source and available for personal and educational use.
