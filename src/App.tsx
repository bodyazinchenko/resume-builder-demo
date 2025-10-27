import { pdf } from "@react-pdf/renderer";
import ResumeForm from "./components/ResumeForm";
import { ResumePdfTemplate } from "./components/ResumePdfTemplate";
import "./App.css";
import type { ResumeData } from "./types";

function App() {
  const createResumePdfInNewTab = async (resume: ResumeData) => {
    const blob = await pdf(<ResumePdfTemplate resume={resume} />).toBlob();

    const url = URL.createObjectURL(blob);

    window.open(url, "_blank");
  };

  return <ResumeForm onSubmit={createResumePdfInNewTab} />;
}

export default App;
