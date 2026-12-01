import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";

const resumeFile = "/Ayush_Korde_Finalll.pdf";

export default function ResumePage() {
  return <main className="resume-document-page">
    <header className="resume-document-header">
      <Link href="/" className="resume-document-back">AK <span/> AYUSH KORDE</Link>
      <p>OFFICIAL RÉSUMÉ · PDF</p>
      <div><a href={resumeFile} target="_blank" rel="noreferrer">OPEN PDF <ArrowUpRight size={13}/></a><a href={resumeFile} download><ArrowDownToLine size={13}/> DOWNLOAD</a></div>
    </header>
    <iframe className="resume-document-frame" src={`${resumeFile}#view=FitH`} title="Ayush Korde official résumé" />
  </main>;
}
