'use client';

import React, { useState, useRef } from 'react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  FileText,
  User,
  Briefcase,
  GraduationCap,
  Sparkles,
  Download,
  ScanSearch,
  LayoutTemplate,
  Trash2,
  Award,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { simulateAtsScan, type AtsScanOutput } from '@/ai/flows/ats-scan-simulation';
import { optimizeResumeSection, OptimizeResumeSectionOutput } from '@/ai/flows/ai-content-optimization';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ScrollArea } from '@/components/ui/scroll-area';

type PersonalInfo = { name: string; email: string; phone: string; linkedin: string; };
type Experience = { title: string; company: string; startDate: string; endDate: string; description: string; };
type Education = { degree: string; school: string; graduationDate: string; };
type Certification = { name: string; issuer: string; date: string; };

type ResumeData = {
  personalInfo: PersonalInfo;
  summary: string;
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  skills: string[];
};

type Section = | 'personalInfo' | 'summary' | 'experience' | 'education' | 'certifications' | 'skills';

type OptimizableSection = 'summary' | 'experience';

const initialResumeData: ResumeData = {
  personalInfo: { name: 'John Doe', email: 'john.doe@email.com', phone: '123-456-7890', linkedin: 'linkedin.com/in/johndoe' },
  summary: 'A highly motivated and experienced software engineer with a passion for building innovative solutions.',
  experience: [{ title: 'Senior Software Engineer', company: 'Tech Corp', startDate: 'Jan 2020', endDate: 'Present', description: '- Led the development of a new microservices architecture.\n- Mentored junior engineers.' }],
  education: [{ degree: 'B.S. in Computer Science', school: 'State University', graduationDate: 'May 2019' }],
  certifications: [{ name: 'Certified Kubernetes Administrator (CKA)', issuer: 'Cloud Native Computing Foundation', date: 'Dec 2021' }],
  skills: ['JavaScript', 'React', 'Node.js', 'TypeScript', 'Firebase', 'Kubernetes'],
};

export default function ResumeBuilderPage() {
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);
  const [activeSection, setActiveSection] = useState<Section>('personalInfo');
  const resumePreviewRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<AtsScanOutput | null>(null);
  const [showScanResult, setShowScanResult] = useState(false);

  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationResult, setOptimizationResult] = useState<(OptimizeResumeSectionOutput & { section: OptimizableSection, index?: number }) | null>(null);
  const [showOptimizationResult, setShowOptimizationResult] = useState(false);

  const handleInputChange = (section: keyof ResumeData, field: any, value: any, index?: number) => {
    setResumeData(prev => {
      const newPrev = { ...prev };
      if (Array.isArray(newPrev[section])) {
        const newArr = [...(newPrev[section] as any[])];
        newArr[index!] = { ...newArr[index!], [field]: value };
        return { ...newPrev, [section]: newArr };
      } else {
        return { ...newPrev, [section]: { ...(newPrev[section] as object), [field]: value } };
      }
    });
  };

  const addExperience = () => setResumeData(prev => ({ ...prev, experience: [...prev.experience, { title: '', company: '', startDate: '', endDate: '', description: '' }] }));
  const removeExperience = (index: number) => setResumeData(prev => ({ ...prev, experience: prev.experience.filter((_, i) => i !== index) }));
  const addEducation = () => setResumeData(prev => ({ ...prev, education: [...prev.education, { degree: '', school: '', graduationDate: '' }] }));
  const removeEducation = (index: number) => setResumeData(prev => ({ ...prev, education: prev.education.filter((_, i) => i !== index) }));
  const addCertification = () => setResumeData(prev => ({ ...prev, certifications: [...prev.certifications, { name: '', issuer: '', date: '' }] }));
  const removeCertification = (index: number) => setResumeData(prev => ({ ...prev, certifications: prev.certifications.filter((_, i) => i !== index) }));
  
  const handleAtsScan = async () => {
    setIsScanning(true);
    setScanResult(null);
    toast({ title: 'ATS Scan Started', description: 'Analyzing your resume...' });
    try {
      const resumeText = `
        ${resumeData.personalInfo.name}
        ${resumeData.summary}
        ${resumeData.experience.map(e => `${e.title} at ${e.company}\n${e.description}`).join('\n')}
        ${resumeData.education.map(e => `${e.degree} from ${e.school}`).join('\n')}
        ${resumeData.certifications.map(c => `${c.name} from ${c.issuer}`).join('\n')}
        Skills: ${resumeData.skills.join(', ')}
      `;
      const result = await simulateAtsScan({ resumeText });
      setScanResult(result);
      setShowScanResult(true);
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'ATS Scan Failed', description: 'Could not analyze resume. Please try again.' });
    } finally {
      setIsScanning(false);
    }
  };

  const handleOptimize = async (section: OptimizableSection, content: string, index?: number) => {
    setIsOptimizing(true);
    toast({ title: 'AI Optimization Started', description: `Optimizing ${section}...` });
    try {
      const result = await optimizeResumeSection({ sectionContent: content, sectionType: section });
      setOptimizationResult({ ...result, section, index });
      setShowOptimizationResult(true);
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'Optimization Failed', description: 'Could not optimize content. Please try again.' });
    } finally {
      setIsOptimizing(false);
    }
  };
  
  const applyOptimization = () => {
    if (!optimizationResult) return;
    const { section, index, optimizedContent } = optimizationResult;
    if (section === 'summary') {
      setResumeData(prev => ({ ...prev, summary: optimizedContent }));
    } else if (section === 'experience' && index !== undefined) {
      handleInputChange('experience', 'description', optimizedContent, index);
    }
    toast({ title: 'Content Updated', description: 'Your resume has been updated with the optimized content.' });
    setShowOptimizationResult(false);
    setOptimizationResult(null);
  };
  
  const handleDownloadPdf = async () => {
    const element = resumePreviewRef.current;
    if (!element) {
        toast({ variant: 'destructive', title: 'Error', description: 'Could not find resume preview to download.' });
        return;
    }
    toast({ title: 'Preparing Download', description: 'Generating PDF of your resume...' });

    const canvas = await html2canvas(element, {
        scale: 2, // Higher scale for better quality
        useCORS: true,
        height: element.scrollHeight,
        windowHeight: element.scrollHeight
    });
    
    const imgData = canvas.toDataURL('image/png');
    
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    
    const ratio = canvasWidth / canvasHeight;
    
    let imgWidthInPdf = pdfWidth;
    let imgHeightInPdf = pdfWidth / ratio;
    
    if (imgHeightInPdf > pdfHeight) {
      imgHeightInPdf = pdfHeight;
      imgWidthInPdf = pdfHeight * ratio;
    }
    
    const xOffset = (pdfWidth - imgWidthInPdf) / 2;

    pdf.addImage(imgData, 'PNG', xOffset, 0, imgWidthInPdf, imgHeightInPdf);
    pdf.save('resume.pdf');

    toast({ title: 'Download Complete', description: 'Your resume has been saved as resume.pdf' });
  };

  const renderSectionForm = () => {
    switch (activeSection) {
      case 'personalInfo': return <Card><CardHeader><CardTitle>Personal Information</CardTitle></CardHeader><CardContent className="space-y-4"><div className="grid gap-2"><Label htmlFor="name">Full Name</Label><Input id="name" value={resumeData.personalInfo.name} onChange={e => handleInputChange('personalInfo', 'name', e.target.value)} /></div><div className="grid gap-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" value={resumeData.personalInfo.email} onChange={e => handleInputChange('personalInfo', 'email', e.target.value)} /></div><div className="grid gap-2"><Label htmlFor="phone">Phone</Label><Input id="phone" value={resumeData.personalInfo.phone} onChange={e => handleInputChange('personalInfo', 'phone', e.target.value)} /></div><div className="grid gap-2"><Label htmlFor="linkedin">LinkedIn</Label><Input id="linkedin" value={resumeData.personalInfo.linkedin} onChange={e => handleInputChange('personalInfo', 'linkedin', e.target.value)} /></div></CardContent></Card>;
      case 'summary': return <Card><CardHeader><CardTitle>Professional Summary</CardTitle></CardHeader><CardContent><Textarea value={resumeData.summary} onChange={e => setResumeData(prev => ({ ...prev, summary: e.target.value }))} rows={6} /><Button size="sm" variant="outline" className="mt-2" onClick={() => handleOptimize('summary', resumeData.summary)} disabled={isOptimizing}>{isOptimizing ? <Loader2 className="animate-spin" /> : <Sparkles />} Optimize with AI</Button></CardContent></Card>;
      case 'experience': return <div className="space-y-4"><h3 className="text-xl font-headline">Work Experience</h3>{resumeData.experience.map((exp, index) => <Card key={index} className="p-4 relative"><Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removeExperience(index)}><Trash2 className="h-4 w-4" /></Button><div className="grid gap-2"><Label>Job Title</Label><Input value={exp.title} onChange={e => handleInputChange('experience', 'title', e.target.value, index)} /><Label>Company</Label><Input value={exp.company} onChange={e => handleInputChange('experience', 'company', e.target.value, index)} /><div className="grid grid-cols-2 gap-4"><div><Label>Start Date</Label><Input value={exp.startDate} onChange={e => handleInputChange('experience', 'startDate', e.target.value, index)} /></div><div><Label>End Date</Label><Input value={exp.endDate} onChange={e => handleInputChange('experience', 'endDate', e.target.value, index)} /></div></div><Label>Description</Label><Textarea value={exp.description} onChange={e => handleInputChange('experience', 'description', e.target.value, index)} rows={4} /><Button size="sm" variant="outline" className="mt-2" onClick={() => handleOptimize('experience', exp.description, index)} disabled={isOptimizing}>{isOptimizing ? <Loader2 className="animate-spin" /> : <Sparkles />} Optimize with AI</Button></div></Card>)}<Button onClick={addExperience}>Add Experience</Button></div>;
      case 'education': return <div className="space-y-4"><h3 className="text-xl font-headline">Education</h3>{resumeData.education.map((edu, index) => <Card key={index} className="p-4 relative"><Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removeEducation(index)}><Trash2 className="h-4 w-4" /></Button><div className="grid gap-2"><Label>Degree</Label><Input value={edu.degree} onChange={e => handleInputChange('education', 'degree', e.target.value, index)} /><Label>School</Label><Input value={edu.school} onChange={e => handleInputChange('education', 'school', e.target.value, index)} /><Label>Graduation Date</Label><Input value={edu.graduationDate} onChange={e => handleInputChange('education', 'graduationDate', e.target.value, index)} /></div></Card>)}<Button onClick={addEducation}>Add Education</Button></div>;
      case 'certifications': return <div className="space-y-4"><h3 className="text-xl font-headline">Certifications</h3>{resumeData.certifications.map((cert, index) => <Card key={index} className="p-4 relative"><Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removeCertification(index)}><Trash2 className="h-4 w-4" /></Button><div className="grid gap-2"><Label>Certification Name</Label><Input value={cert.name} onChange={e => handleInputChange('certifications', 'name', e.target.value, index)} /><Label>Issuing Organization</Label><Input value={cert.issuer} onChange={e => handleInputChange('certifications', 'issuer', e.target.value, index)} /><Label>Date Obtained</Label><Input value={cert.date} onChange={e => handleInputChange('certifications', 'date', e.target.value, index)} /></div></Card>)}<Button onClick={addCertification}>Add Certification</Button></div>;
      case 'skills': return <Card><CardHeader><CardTitle>Skills</CardTitle></CardHeader><CardContent><p className="text-sm text-muted-foreground mb-2">Enter skills separated by commas.</p><Textarea value={resumeData.skills.join(', ')} onChange={e => setResumeData(prev => ({ ...prev, skills: e.target.value.split(',').map(s => s.trim()) }))} rows={5} /></CardContent></Card>;
      default: return null;
    }
  };

  const renderResumePreview = () => (
    <Card className="h-full shadow-2xl">
      <ScrollArea className="h-full">
        <div ref={resumePreviewRef} className="p-8 bg-white text-gray-800 font-body print-area" style={{ width: '210mm' }}>
          <div className="text-center border-b border-gray-300 pb-4 mb-5">
            <h1 className="text-3xl font-bold font-headline text-gray-900">{resumeData.personalInfo.name}</h1>
            <p className="text-sm text-gray-600 mt-2">
              {resumeData.personalInfo.email} &bull; {resumeData.personalInfo.phone} &bull; {resumeData.personalInfo.linkedin}
            </p>
          </div>

          {resumeData.summary && (
            <div className="mb-5">
              <h2 className="text-lg font-bold font-headline uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-1 mb-3">Summary</h2>
              <p className="text-sm text-gray-700 whitespace-pre-wrap">{resumeData.summary}</p>
            </div>
          )}

          {resumeData.experience.length > 0 && !!resumeData.experience[0].title && (
            <div className="mb-5">
              <h2 className="text-lg font-bold font-headline uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-1 mb-3">Experience</h2>
              {resumeData.experience.map((exp, i) => (
                <div key={i} className="mb-3 last:mb-0">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-base font-semibold text-gray-900">{exp.title}</h3>
                    <p className="text-xs text-gray-600 font-mono">{exp.startDate} - {exp.endDate}</p>
                  </div>
                  <p className="text-sm font-medium text-gray-700">{exp.company}</p>
                  <ul className="list-disc pl-5 mt-2 text-sm text-gray-700 space-y-1">
                    {exp.description.split('\n').filter(l => l.trim() !== '').map((line, j) => (
                      <li key={j}>{line.replace(/^-/, '').trim()}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {resumeData.education.length > 0 && !!resumeData.education[0].degree && (
            <div className="mb-5">
              <h2 className="text-lg font-bold font-headline uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-1 mb-3">Education</h2>
              {resumeData.education.map((edu, i) => (
                <div key={i} className="mb-3 last:mb-0">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-base font-semibold text-gray-900">{edu.degree}</h3>
                    <p className="text-xs text-gray-600 font-mono">{edu.graduationDate}</p>
                  </div>
                  <p className="text-sm font-medium text-gray-700">{edu.school}</p>
                </div>
              ))}
            </div>
          )}

          {resumeData.certifications.length > 0 && !!resumeData.certifications[0].name && (
            <div className="mb-5">
              <h2 className="text-lg font-bold font-headline uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-1 mb-3">Certifications</h2>
              {resumeData.certifications.map((cert, i) => (
                <div key={i} className="mb-3 last:mb-0">
                   <div className="flex justify-between items-baseline">
                    <h3 className="text-base font-semibold text-gray-900">{cert.name}</h3>
                    <p className="text-xs text-gray-600 font-mono">{cert.date}</p>
                  </div>
                  <p className="text-sm font-medium text-gray-700">{cert.issuer}</p>
                </div>
              ))}
            </div>
          )}

          {resumeData.skills.length > 0 && !!resumeData.skills[0] && (
            <div className="mb-5">
              <h2 className="text-lg font-bold font-headline uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-1 mb-3">Skills</h2>
              <p className="text-sm text-gray-700">{resumeData.skills.join(' • ')}</p>
            </div>
          )}
        </div>
      </ScrollArea>
    </Card>
  );

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-muted/40">
        <Sidebar>
          <SidebarHeader><div className="flex items-center gap-2"><FileText className="h-6 w-6 text-primary" /><span className="font-bold font-headline text-lg">ResumeCraft AI</span></div></SidebarHeader>
          <SidebarContent><SidebarMenu>
              <SidebarMenuItem><SidebarMenuButton onClick={() => setActiveSection('personalInfo')} isActive={activeSection === 'personalInfo'}><User />Personal Info</SidebarMenuButton></SidebarMenuItem>
              <SidebarMenuItem><SidebarMenuButton onClick={() => setActiveSection('summary')} isActive={activeSection === 'summary'}><FileText />Summary</SidebarMenuButton></SidebarMenuItem>
              <SidebarMenuItem><SidebarMenuButton onClick={() => setActiveSection('experience')} isActive={activeSection === 'experience'}><Briefcase />Experience</SidebarMenuButton></SidebarMenuItem>
              <SidebarMenuItem><SidebarMenuButton onClick={() => setActiveSection('education')} isActive={activeSection === 'education'}><GraduationCap />Education</SidebarMenuButton></SidebarMenuItem>
              <SidebarMenuItem><SidebarMenuButton onClick={() => setActiveSection('certifications')} isActive={activeSection === 'certifications'}><Award />Certifications</SidebarMenuButton></SidebarMenuItem>
              <SidebarMenuItem><SidebarMenuButton onClick={() => setActiveSection('skills')} isActive={activeSection === 'skills'}><Sparkles />Skills</SidebarMenuButton></SidebarMenuItem>
          </SidebarMenu></SidebarContent>
          <SidebarFooter><SidebarMenu>
              <SidebarMenuItem><SidebarMenuButton><LayoutTemplate />Templates</SidebarMenuButton></SidebarMenuItem>
              <SidebarMenuItem><SidebarMenuButton onClick={handleAtsScan} disabled={isScanning}>{isScanning ? <Loader2 className="animate-spin" /> : <ScanSearch />}ATS Scan</SidebarMenuButton></SidebarMenuItem>
              <SidebarMenuItem><SidebarMenuButton onClick={handleDownloadPdf}><Download />Download PDF</SidebarMenuButton></SidebarMenuItem>
          </SidebarMenu></SidebarFooter>
        </Sidebar>

        <SidebarInset>
          <div className="p-4 md:p-8 grid md:grid-cols-2 gap-8 h-full">
            <ScrollArea className="h-full"><div className="bg-card p-6 rounded-lg shadow-sm">{renderSectionForm()}</div></ScrollArea>
            <div className="h-full overflow-hidden rounded-lg">{renderResumePreview()}</div>
          </div>
        </SidebarInset>
      </div>

      <Dialog open={showScanResult} onOpenChange={setShowScanResult}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>ATS Scan Results</DialogTitle>
            <DialogDescription>Here's how your resume stacks up against applicant tracking systems.</DialogDescription>
          </DialogHeader>
          {scanResult && <div className="space-y-4"><div className="text-center"><p className="text-6xl font-bold text-primary">{scanResult.score}</p><p className="text-sm text-muted-foreground">ATS Friendliness Score</p><Progress value={scanResult.score} className="mt-2" /></div><Alert><AlertCircle className="h-4 w-4" /><AlertTitle>Overall Feedback</AlertTitle><AlertDescription>{scanResult.feedback}</AlertDescription></Alert><h4 className="font-semibold">Issues & Suggestions</h4><ScrollArea className="h-[200px]"><div className="space-y-4 pr-4">{scanResult.issues.map((issue, i) => <div key={i} className="p-3 rounded-md border"><p className="font-semibold">{issue.issue} <span className="text-xs font-normal text-muted-foreground">in {issue.section}</span></p><p className="text-sm text-muted-foreground mt-1"><span className="font-medium text-foreground">Suggestion:</span> {issue.suggestion}</p></div>)}</div></ScrollArea></div>}
          <DialogFooter><Button onClick={() => setShowScanResult(false)}>Close</Button></DialogFooter>
        </DialogContent>
      </Dialog>
      
      <Dialog open={showOptimizationResult} onOpenChange={setShowOptimizationResult}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>AI Content Optimization</DialogTitle>
            <DialogDescription>Here's the AI-suggested improvement for your content.</DialogDescription>
          </DialogHeader>
          {optimizationResult && <div className="space-y-4"><Card><CardHeader><CardTitle>Optimized Content</CardTitle></CardHeader><CardContent><p className="text-sm">{optimizationResult.optimizedContent}</p></CardContent></Card><Card><CardHeader><CardTitle>Explanation</CardTitle></CardHeader><CardContent><p className="text-sm">{optimizationResult.explanation}</p></CardContent></Card></div>}
          <DialogFooter><Button variant="ghost" onClick={() => setShowOptimizationResult(false)}>Cancel</Button><Button onClick={applyOptimization}>Apply Change</Button></DialogFooter>
        </DialogContent>
      </Dialog>

    </SidebarProvider>
  );
}
