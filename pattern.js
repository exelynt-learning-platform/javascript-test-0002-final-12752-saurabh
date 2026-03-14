let totalRows = 5;

function combination(n, r) {
    let res = 1;

    for (let i = 0; i < r; i++) {
        res = res * (n - i) / (i + 1);
    }

    return res;
}

for (let row = 0; row < totalRows; row++) {

    let output = "";

    // spaces for alignment
    for (let space = 0; space < row; space++) {
        output += " ";
    }

    let currentRow = totalRows - row - 1;

    // Pascal triangle values
    for (let col = 0; col <= currentRow; col++) {
        output += combination(currentRow, col) + " ";
    }

    console.log(output.trim());
}
