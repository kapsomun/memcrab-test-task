# 🧪 Memcrab Test Task

A React application built with TypeScript and Vite that generates a dynamic matrix. Users can specify the number of rows (M), columns (N), and the number of nearest cells (X) to display. The table includes features like sorting, summing rows, and displaying percentile values.

---

## 🚀 Features

- **Dynamic Matrix Generation:** Create an M×N matrix with random values.
- **Interactive Table:** Hover over cells to see the nearest values based on the specified percentile.
- **Percentile Calculation:** Display the 60th percentile value for each column.
- **Responsive Design:** Optimized for both desktop and mobile views.

---

## 🛠️ Technologies Used

- **React:** Frontend library for building user interfaces.
- **TypeScript:** Superset of JavaScript that adds static typing.
- **Vite:** Next-generation, fast build tool.
- **ESLint:** Static code analysis tool for identifying problematic patterns in JavaScript code.

---

## 📦 Installation

1. **Clone the repository:**

```bash
git clone https://github.com/kapsomun/memcrab-test-task.git
cd memcrab-test-task
```

2. **Install dependencies:**

```bash
npm install
```

3. **Run the application:**

```bash
npm run dev
```

4. **Open the application in your browser:**

```
http://localhost:5173
```

---

## 📝 Usage

- **Input Fields:**
  - **M:** Number of rows.
  - **N:** Number of columns.
  - **X:** Number of nearest cells to display.

 ## 📊 Table Features

- **View all data:** See all generated cells in the table with their random values.  
- **Row sum:** Each row has an additional column showing the sum of its values.  
- **Column percentile:** The table includes an additional row showing the 60th percentile for each column.  
- **Increment cell value:** Click on any cell to increase its value by 1; row sums and column percentiles update automatically.  
- **Nearest cells highlighting (X):** Hover over a cell to highlight X other cells with values closest to the hovered cell.  
- **Row percentages:** Hover over the row sum cell to see each cell’s percentage contribution to the row total, displayed as text and heatmap background.  
- **Add or remove rows:** Users can append new rows or remove existing ones; all sums and percentiles recalculate accordingly.  
- **Heatmap visualization:** Each row shows a heatmap proportional to the cell values relative to the row maximum.  
