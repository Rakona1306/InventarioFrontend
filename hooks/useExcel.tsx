
import XLSX from 'xlsx'

export default function useExcel() {

  const handleExcel = (id: string, nameFile: string) => {
    const tabla = document.getElementById(id)
    const workbook = XLSX.utils.table_to_book(tabla)
    XLSX.writeFile(workbook, `${nameFile}.xlsx`)
  }

  return {
    handleExcel
  }
}
