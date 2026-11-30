# Tire Search and Filter Application

## 1. Description

This is a TypeScript-based tire product search and filtering application.

The program uses a JSON file containing sample tire inventory data. It searches for products based on tire dimensions (width, aspect ratio, and rim diameter), then applies additional filters such as brand, season, model, and available quantity.

The application runs in the terminal and does not require a graphical user interface.

## 2. Requirements

The following software is required:

- Ubuntu Linux
- Node.js (version 18 or later)
- npm (Node Package Manager)

## 3. Project Structure

```bash
setu-code-sample/
├── data/
│   └── product_data.json
├── tire-search.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.txt
```

## 4. Installation

Open a terminal and navigate to the project directory.

Update the Ubuntu package list:

```bash
sudo apt update
```

Install Node.js and npm if they are not already installed:

```bash
sudo apt install nodejs npm
```

Install the project dependencies:

```bash
npm install
```

## 5. Compilation

Compile the TypeScript source code using:

```bash
npx tsc
```

This generates the JavaScript output in the `dist` directory.

The JSON inventory file must also be copied into the corresponding output directory:

```bash
mkdir -p dist/data
cp data/product_data.json dist/data/
```

## 6. Running the Application

Run the compiled JavaScript program using:

```bash
node dist/tire-search.js
```

The application will execute the predefined search test cases and display the matching and filtered tire products in the terminal.

## 7. Sample Data

The application uses `data/product_data.json` as its sample tire inventory.

The data is provided for demonstration and testing purposes.