const totalRows = 5;

function combination(n, r) {
    let result = 1;
    for (let i = 0; i < r; i++) {
        result = result * (n - i) / (i + 1);
    }
    return result;
}

for (let row = 0; row < totalRows; row++) {
    let line = "";

    for (let space = 0; space < row; space++) {
        line += " ";
    }

    const currentRow = totalRows - row - 1;

    for (let col = 0; col <= currentRow; col++) {
        line += combination(currentRow, col);
        if (col < currentRow) {
            line += " ";
        }
    }

    console.log(line);
}
