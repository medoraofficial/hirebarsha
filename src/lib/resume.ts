import { jsPDF } from 'jspdf';
import { SEASONS, SKILLS } from '@/constants/content';
import { toast } from 'sonner';
export function downloadResume() {
 const doc = new jsPDF(); let y = 24;
 const line = (text: string, size = 11) => { doc.setFontSize(size); const lines = doc.splitTextToSize(text, 172); doc.text(lines, 20, y); y += lines.length * 6 + 3; };
 doc.setTextColor(180, 10, 20); line('BARSHA KUMARI SINGH', 22); doc.setTextColor(30, 30, 30);
 line('Kolkata, India | barshasingh2080@gmail.com'); line('A life. A journey. A story.', 12);
 line('PROFESSIONAL OBJECTIVE',14); line('To contribute in a process-driven organization, applying my knowledge and skills toward mutual growth and continuing professional development.');
 line('EDUCATION & TRAINING',14);
 SEASONS.forEach(s => { line(`${s.id <= 3 ? s.year + ' | ' : ''}${s.id === 1 ? 'Class X / Madhyamik' : s.id === 2 ? 'Higher Secondary / Class XII' : s.id === 3 ? "Bachelor’s Degree" : s.id === 4 ? 'Advanced Diploma in Computer Application' : 'Data Analytics with Power BI'}`,12); line(`${s.institution} | ${s.board}${s.score ? ' | ' + s.score : ''}`); });
 line('TECHNICAL SKILLS',14); line(SKILLS.map(s => s.title).join(', ')); line('PERSONAL INTERESTS & LANGUAGES',14); line('Communication and teamwork, painting, sketching, reading and creativity.'); line('Languages: Hindi, English and Bengali.');
 doc.save('Barsha-Kumari-Singh-CV.pdf'); toast.success('Your privacy-safe CV has been downloaded.');
}
