'use client';

import React, { useState } from 'react';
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
import { Card, CardContent } from '@/components/ui/card';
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
} from 'lucide-react';

// Define types for resume sections
type PersonalInfo = {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
};

type Experience = {
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
};

type Education = {
  degree: string;
  school: string;
  graduationDate: string;
};

type ResumeData = {
  personalInfo: PersonalInfo;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
};

type Section =
  | 'personalInfo'
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills';

const initialResumeData: ResumeData = {
  personalInfo: {
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '123-456-7890',
    linkedin: 'linkedin.com/in/johndoe',
  },
  summary:
    'A highly motivated and experienced software engineer with a passion for building innovative solutions.',
  experience: [
    {
      title: 'Senior Software Engineer',
      company: 'Tech Corp',
      startDate: 'Jan 2020',
      endDate: 'Present',
      description:
        '- Led the development of a new microservices architecture.\n- Mentored junior engineers.',
    },
  ],
  education: [
    {
      degree: 'B.S. in Computer Science',
      school: 'State University',
      graduationDate: 'May 2019',
    },
  ],
  skills: ['JavaScript', 'React', 'Node.js', 'TypeScript', 'Firebase'],
};

export default function ResumeBuilderPage() {
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);
  const [activeSection, setActiveSection] = useState<Section>('personalInfo');

  const handleInputChange = (
    section: keyof ResumeData,
    field: any,
    value: any,
    index?: number
  ) => {
    setResumeData(prev => {
      const newPrev = { ...prev };
      if (Array.isArray(newPrev[section])) {
        const newArr = [...(newPrev[section] as any[])];
        newArr[index!] = { ...newArr[index!], [field]: value };
        return { ...newPrev, [section]: newArr };
      } else {
        return {
          ...newPrev,
          [section]: { ...(newPrev[section] as object), [field]: value },
        };
      }
    });
  };

  const handleSummaryChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setResumeData(prev => ({ ...prev, summary: e.target.value }));
  };

  const handleSkillsChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setResumeData(prev => ({ ...prev, skills: e.target.value.split(',').map(s => s.trim()) }));
  };

  const addExperience = () => {
    setResumeData(prev => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          title: '',
          company: '',
          startDate: '',
          endDate: '',
          description: '',
        },
      ],
    }));
  };

  const removeExperience = (index: number) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index),
    }));
  };

  const addEducation = () => {
    setResumeData(prev => ({
      ...prev,
      education: [
        ...prev.education,
        {
          degree: '',
          school: '',
          graduationDate: '',
        },
      ],
    }));
  };

  const removeEducation = (index: number) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index),
    }));
  };

  const renderSectionForm = () => {
    switch (activeSection) {
      case 'personalInfo':
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-headline">Personal Information</h3>
            <div className="grid gap-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={resumeData.personalInfo.name}
                onChange={e =>
                  handleInputChange('personalInfo', 'name', e.target.value)
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={resumeData.personalInfo.email}
                onChange={e =>
                  handleInputChange('personalInfo', 'email', e.target.value)
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={resumeData.personalInfo.phone}
                onChange={e =>
                  handleInputChange('personalInfo', 'phone', e.target.value)
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="linkedin">LinkedIn</Label>
              <Input
                id="linkedin"
                value={resumeData.personalInfo.linkedin}
                onChange={e =>
                  handleInputChange('personalInfo', 'linkedin', e.target.value)
                }
              />
            </div>
          </div>
        );
      case 'summary':
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-headline">Summary</h3>
            <Textarea
              value={resumeData.summary}
              onChange={handleSummaryChange}
              rows={5}
            />
          </div>
        );
      case 'experience':
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-headline">Work Experience</h3>
            {resumeData.experience.map((exp, index) => (
              <Card key={index} className="p-4 relative">
                 <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removeExperience(index)}>
                    <Trash2 className="h-4 w-4" />
                </Button>
                <div className="grid gap-2">
                  <Label>Job Title</Label>
                  <Input value={exp.title} onChange={(e) => handleInputChange('experience', 'title', e.target.value, index)} />
                  <Label>Company</Label>
                  <Input value={exp.company} onChange={(e) => handleInputChange('experience', 'company', e.target.value, index)} />
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Start Date</Label>
                      <Input value={exp.startDate} onChange={(e) => handleInputChange('experience', 'startDate', e.target.value, index)} />
                    </div>
                    <div>
                      <Label>End Date</Label>
                      <Input value={exp.endDate} onChange={(e) => handleInputChange('experience', 'endDate', e.target.value, index)} />
                    </div>
                  </div>
                  <Label>Description</Label>
                  <Textarea value={exp.description} onChange={(e) => handleInputChange('experience', 'description', e.target.value, index)} rows={4} />
                </div>
              </Card>
            ))}
            <Button onClick={addExperience}>Add Experience</Button>
          </div>
        );
      case 'education':
        return (
           <div className="space-y-4">
            <h3 className="text-xl font-headline">Education</h3>
            {resumeData.education.map((edu, index) => (
              <Card key={index} className="p-4 relative">
                <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removeEducation(index)}>
                    <Trash2 className="h-4 w-4" />
                </Button>
                <div className="grid gap-2">
                  <Label>Degree</Label>
                  <Input value={edu.degree} onChange={(e) => handleInputChange('education', 'degree', e.target.value, index)} />
                  <Label>School</Label>
                  <Input value={edu.school} onChange={(e) => handleInputChange('education', 'school', e.target.value, index)} />
                  <Label>Graduation Date</Label>
                  <Input value={edu.graduationDate} onChange={(e) => handleInputChange('education', 'graduationDate', e.target.value, index)} />
                </div>
              </Card>
            ))}
            <Button onClick={addEducation}>Add Education</Button>
          </div>
        );
      case 'skills':
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-headline">Skills</h3>
            <p className="text-sm text-muted-foreground">Enter skills separated by commas.</p>
            <Textarea
              value={resumeData.skills.join(', ')}
              onChange={handleSkillsChange}
              rows={5}
            />
          </div>
        );
      default:
        return null;
    }
  };

  const renderResumePreview = () => (
    <Card className="h-full">
      <CardContent className="p-8">
        <div className="flex flex-col h-full overflow-auto">
          <div className="text-center border-b pb-4 mb-4">
            <h1 className="text-3xl font-bold font-headline">{resumeData.personalInfo.name}</h1>
            <p className="text-muted-foreground">
              {resumeData.personalInfo.email} | {resumeData.personalInfo.phone} | {resumeData.personalInfo.linkedin}
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold font-headline border-b mb-2">Summary</h2>
            <p className="text-sm">{resumeData.summary}</p>
          </div>
          <div className="mt-4">
            <h2 className="text-xl font-bold font-headline border-b mb-2">Experience</h2>
            {resumeData.experience.map((exp, i) => (
              <div key={i} className="mb-4">
                <h3 className="text-lg font-semibold">{exp.title}</h3>
                <p className="text-sm font-medium">{exp.company}</p>
                <p className="text-xs text-muted-foreground">{exp.startDate} - {exp.endDate}</p>
                <ul className="list-disc pl-5 mt-1 text-sm">
                  {exp.description.split('\n').map((line, j) => (
                    <li key={j}>{line}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <h2 className="text-xl font-bold font-headline border-b mb-2">Education</h2>
            {resumeData.education.map((edu, i) => (
              <div key={i} className="mb-2">
                <h3 className="text-lg font-semibold">{edu.degree}</h3>
                <p className="text-sm font-medium">{edu.school}</p>
                <p className="text-xs text-muted-foreground">{edu.graduationDate}</p>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <h2 className="text-xl font-bold font-headline border-b mb-2">Skills</h2>
            <p className="text-sm">{resumeData.skills.join(', ')}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2">
              <FileText className="h-6 w-6 text-primary" />
              <span className="font-bold font-headline text-lg">ResumeCraft AI</span>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={() => setActiveSection('personalInfo')}
                  isActive={activeSection === 'personalInfo'}
                >
                  <User />
                  Personal Info
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={() => setActiveSection('summary')}
                  isActive={activeSection === 'summary'}
                >
                  <FileText />
                  Summary
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={() => setActiveSection('experience')}
                  isActive={activeSection === 'experience'}
                >
                  <Briefcase />
                  Experience
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={() => setActiveSection('education')}
                  isActive={activeSection === 'education'}
                >
                  <GraduationCap />
                  Education
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={() => setActiveSection('skills')}
                  isActive={activeSection === 'skills'}
                >
                  <Sparkles />
                  Skills
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
             <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton>
                        <LayoutTemplate />
                        Templates
                    </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <SidebarMenuButton>
                        <ScanSearch />
                        ATS Scan
                    </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <SidebarMenuButton>
                        <Download />
                        Download
                    </SidebarMenuButton>
                </SidebarMenuItem>
             </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset>
          <div className="p-4 md:p-8 grid md:grid-cols-2 gap-8 h-[calc(100vh-4rem)]">
            <div className="bg-card p-6 rounded-lg shadow-sm h-full overflow-y-auto">
              {renderSectionForm()}
            </div>
            <div className="h-full overflow-hidden">
              {renderResumePreview()}
            </div>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
