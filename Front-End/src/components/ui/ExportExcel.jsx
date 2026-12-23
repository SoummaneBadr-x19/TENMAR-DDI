import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export default function ExportExcel({ data, fileName }) {

  const exportFile = () => {

    const ws = XLSX.utils.json_to_sheet(data);

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

    const excelBuffer = XLSX.write(wb, {
      bookType: "xlsx",
      type: "array"
    });

    const blob = new Blob([excelBuffer], {
      type: "application/octet-stream"
    });

    saveAs(blob, fileName + ".xlsx");
  };

  return (
    <button className="btn btn-success" onClick={exportFile}>
      Export Excel
    </button>
  );
}