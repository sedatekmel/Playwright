const ExcelJS = require('exceljs');
const { test,expect } = require('@playwright/test');

async function writeExcelTest(searchText, replaceText, change, filePath) {

    const workbook = ExcelJS.Workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet('Sheet1');
    const output = await readExcel(worksheet, searchText);

    const cell = worksheet.getCell(output.row, output.column + change.colChange);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath);
}

async function readExcel(worksheet, searchText) {

    let output = { row: -1, column: -1 };
    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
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

//writeExcelTest('Kivi', 100, { rowChange: 0, colChange: 2 }, "/Users/sedatekmel/Downloads/exceldownloadTest.xlsx");

test('Upload download excel validation', async ({ page }) => {
 const textSearch = 'Kivi';
  const updateValue = '100';

  await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html');

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download' }).click();
  const download = await downloadPromise;

  const filePath = '/Users/sedatekmel/Downloads/download.xlsx';

  // ✅ Dosyayı gerçekten bu path'e kaydet
  await download.saveAs(filePath);

  // ✅ Excel güncelle
  await writeExcelTest(textSearch, updateValue, { rowChange: 0, colChange: 2 }, filePath);

  // ✅ Upload
  await page.locator('#fileinput').setInputFiles(filePath);

  const desiredRow = page.getByRole('row').filter({ has: page.getByText(textSearch) });
  await expect(desiredRow.locator('#cell-4-undefined')).toContainText(updateValue);
});


