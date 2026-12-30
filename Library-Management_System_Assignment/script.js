* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f4f6fb;
    color: #222;
}


/* Header */

header {
    background: linear-gradient(135deg, #182848, #4b6cb7);
    color: white;
    text-align: center;
    padding: 35px 20px;
}

header h1 {
    font-size: 32px;
    margin-bottom: 8px;
}

header p {
    font-size: 16px;
}


/* Main container */

.container {
    width: 90%;
    max-width: 1100px;
    margin: 30px auto;
}


/* Cards */

.card {
    background: white;
    padding: 25px;
    margin-bottom: 25px;
    border-radius: 12px;

    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
}

.card h2 {
    margin-bottom: 20px;
    color: #182848;
}


/* Form */

label {
    display: block;
    margin-top: 12px;
    margin-bottom: 6px;
    font-weight: bold;
}

input {
    width: 100%;
    padding: 12px;

    border: 1px solid #ccc;
    border-radius: 7px;

    font-size: 15px;
}

input:focus {
    outline: none;
    border-color: #4b6cb7;
}


/* Buttons */

button {
    margin-top: 20px;

    padding: 12px 20px;

    border: none;
    border-radius: 7px;

    background: #4b6cb7;
    color: white;

    font-size: 15px;
    font-weight: bold;

    cursor: pointer;
}

button:hover {
    background: #182848;
}

.cancel {
    background: #777;
    display: none;
    margin-left: 8px;
}

.cancel:hover {
    background: #555;
}


/* Book Header */

.book-header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    gap: 20px;
}

.book-header p {
    color: #666;
}

#search {
    width: 250px;
}


/* Table */

.table-container {
    overflow-x: auto;
}

table {
    width: 100%;
    margin-top: 20px;

    border-collapse: collapse;
}

th {
    background: #182848;
    color: white;

    padding: 14px;
}

td {
    padding: 13px;
    border-bottom: 1px solid #ddd;

    text-align: center;
}

tr:hover {
    background: #f5f7ff;
}


/* Action buttons */

.edit-btn {
    background: #3498db;
    margin: 0 4px;
}

.edit-btn:hover {
    background: #217dbb;
}

.delete-btn {
    background: #e74c3c;
    margin: 0 4px;
}

.delete-btn:hover {
    background: #c0392b;
}


/* Footer */

footer {
    text-align: center;
    padding: 20px;

    color: #666;
}


/* Mobile */

@media (max-width: 700px) {

    header h1 {
        font-size: 24px;
    }

    .book-header {
        flex-direction: column;
        align-items: stretch;
    }

    #search {
        width: 100%;
    }

    table {
        font-size: 13px;
    }

    th,
    td {
        padding: 8px;
    }

}