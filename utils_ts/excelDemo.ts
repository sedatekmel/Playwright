const ExcelJS = require('exceljs');

async function writeExcel(searchText:string, replaceText:string, change:any, filePath:any) {

    const workbook = ExcelJS.Workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet('Sheet1');
    const output = await readExcel(worksheet, searchText);

    const cell = worksheet.getCell(output.row, output.column + change.colChange);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath);
}

async function readExcel(worksheet:any, searchText:string) {

    let output = { row: -1, column: -1 };
    worksheet.eachRow((row:any, rowNumber:number) => {
        row.eachCell((cell:any, colNumber:number) => {
            //console.log(cell.value);
            if (cell.value === searchText) {
                output.row = rowNumber;
                output.column = colNumber;
                // console.log(rowNumber + " - " + colNumber) //3-2 indis 1 den başlar 0 dan değil.
            }
        })
    })
    return output;
}

writeExcel('Kivi', '100', { rowChange: 0, colChange: 2 }, "/Users/sedatekmel/Downloads/exceldownloadTest.xlsx");


