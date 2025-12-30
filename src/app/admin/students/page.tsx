'use client';

import { useState, useRef } from 'react';
import { AdminLayout } from '@/components/admin-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Progress } from '@/components/ui/progress';
import { 
  mockUsers, 
  mockCompanies, 
  getCompanyById, 
  getOverallProgress,
  mockModules,
  getModuleProgress
} from '@/lib/mock-data';
import { User } from '@/lib/types';
import { Search, Pause, Play, Eye, Building2, Download, Upload, MoreHorizontal, Mail, FileText, Users, CheckSquare } from 'lucide-react';
import { toast } from 'sonner';

export default function StudentManagementPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<User | null>(null);
  const [students, setStudents] = useState(mockUsers.filter(u => u.role === 'student'));
  const [companies, setCompanies] = useState(mockCompanies);
  const [selectedStudents, setSelectedStudents] = useState<Set<string>>(new Set());
  const [importDialogOpen, setImportDialogOpen] = useState(false);
  const [csvPreview, setCsvPreview] = useState<{ name: string; email: string; company: string }[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleStudentStatus = (studentId: string) => {
    setStudents(students.map(s => 
      s.id === studentId 
        ? { ...s, status: s.status === 'active' ? 'paused' : 'active' } 
        : s
    ));
    const student = students.find(s => s.id === studentId);
    toast.success(`${student?.name} ${student?.status === 'active' ? 'paused' : 'activated'}`);
  };

  const toggleCompanyStatus = (companyId: string) => {
    const newStatus = companies.find(c => c.id === companyId)?.status === 'active' ? 'paused' : 'active';
    setCompanies(companies.map(c => 
      c.id === companyId ? { ...c, status: newStatus } : c
    ));
    // Also update all students in that company
    setStudents(students.map(s => 
      s.companyId === companyId ? { ...s, status: newStatus } : s
    ));
    toast.success(`Company ${newStatus === 'active' ? 'activated' : 'paused'}`);
  };

  const toggleSelectStudent = (studentId: string) => {
    const newSelected = new Set(selectedStudents);
    if (newSelected.has(studentId)) {
      newSelected.delete(studentId);
    } else {
      newSelected.add(studentId);
    }
    setSelectedStudents(newSelected);
  };

  const toggleSelectAll = () => {
    if (selectedStudents.size === filteredStudents.length) {
      setSelectedStudents(new Set());
    } else {
      setSelectedStudents(new Set(filteredStudents.map(s => s.id)));
    }
  };

  const bulkPause = () => {
    setStudents(students.map(s => 
      selectedStudents.has(s.id) ? { ...s, status: 'paused' } : s
    ));
    toast.success(`${selectedStudents.size} students paused`);
    setSelectedStudents(new Set());
  };

  const bulkActivate = () => {
    setStudents(students.map(s => 
      selectedStudents.has(s.id) ? { ...s, status: 'active' } : s
    ));
    toast.success(`${selectedStudents.size} students activated`);
    setSelectedStudents(new Set());
  };

  const bulkSendPasswordReset = () => {
    toast.success(`Password reset emails sent to ${selectedStudents.size} students`);
    setSelectedStudents(new Set());
  };

  const exportToCSV = () => {
    const headers = ['Name', 'Email', 'Company', 'Status', 'Progress', 'Last Login', 'Created'];
    const rows = students.map(s => {
      const company = getCompanyById(s.companyId || '');
      const progress = getOverallProgress(s.id);
      return [
        s.name,
        s.email,
        company?.name || '',
        s.status,
        `${progress}%`,
        s.lastLoginAt?.toLocaleDateString() || 'Never',
        s.createdAt.toLocaleDateString()
      ];
    });
    
    const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `students-export-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Students exported to CSV');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const lines = text.split('\n').filter(line => line.trim());
      const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
      
      const nameIdx = headers.findIndex(h => h.includes('name'));
      const emailIdx = headers.findIndex(h => h.includes('email'));
      const companyIdx = headers.findIndex(h => h.includes('company'));

      if (nameIdx === -1 || emailIdx === -1) {
        toast.error('CSV must have Name and Email columns');
        return;
      }

      const preview = lines.slice(1).map(line => {
        const cols = line.split(',').map(c => c.trim());
        return {
          name: cols[nameIdx] || '',
          email: cols[emailIdx] || '',
          company: companyIdx !== -1 ? cols[companyIdx] || '' : ''
        };
      }).filter(row => row.name && row.email);

      setCsvPreview(preview);
      setImportDialogOpen(true);
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const importStudents = () => {
    const newStudents: User[] = csvPreview.map((row, index) => {
      const company = companies.find(c => c.name.toLowerCase() === row.company.toLowerCase());
      return {
        id: `imported-${Date.now()}-${index}`,
        email: row.email,
        name: row.name,
        role: 'student' as const,
        companyId: company?.id,
        status: 'active' as const,
        createdAt: new Date(),
        lastLoginAt: undefined
      };
    });
    
    setStudents([...students, ...newStudents]);
    setImportDialogOpen(false);
    setCsvPreview([]);
    toast.success(`${newStudents.length} students imported`);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Student Management</h1>
          <p className="text-muted-foreground mt-1">Manage student accounts and access</p>
        </div>

        {/* Companies Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Companies
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {companies.map(company => {
                const companyStudents = students.filter(s => s.companyId === company.id);
                const activeCount = companyStudents.filter(s => s.status === 'active').length;
                return (
                  <div key={company.id} className="flex items-center justify-between p-4 rounded-lg border">
                    <div>
                      <h3 className="font-medium">{company.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {activeCount}/{companyStudents.length} active students
                      </p>
                    </div>
                    <Button
                      variant={company.status === 'active' ? 'outline' : 'default'}
                      size="sm"
                      onClick={() => toggleCompanyStatus(company.id)}
                    >
                      {company.status === 'active' ? (
                        <>
                          <Pause className="h-4 w-4 mr-1" />
                          Pause All
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 mr-1" />
                          Activate All
                        </>
                      )}
                    </Button>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Students Table */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Students ({students.length})
              </CardTitle>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search students..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <input
                  type="file"
                  accept=".csv"
                  ref={fileInputRef}
                  className="hidden"
                  onChange={handleFileUpload}
                />
                <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
                  <Upload className="h-4 w-4 mr-2" />
                  Import CSV
                </Button>
                <Button variant="outline" size="sm" onClick={exportToCSV}>
                  <Download className="h-4 w-4 mr-2" />
                  Export CSV
                </Button>
              </div>
            </div>
            {selectedStudents.size > 0 && (
              <div className="flex items-center gap-2 mt-4 p-3 bg-muted rounded-lg">
                <CheckSquare className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">{selectedStudents.size} selected</span>
                <div className="flex-1" />
                <Button variant="outline" size="sm" onClick={bulkActivate}>
                  <Play className="h-3 w-3 mr-1" />
                  Activate
                </Button>
                <Button variant="outline" size="sm" onClick={bulkPause}>
                  <Pause className="h-3 w-3 mr-1" />
                  Pause
                </Button>
                <Button variant="outline" size="sm" onClick={bulkSendPasswordReset}>
                  <Mail className="h-3 w-3 mr-1" />
                  Send Password Reset
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setSelectedStudents(new Set())}>
                  Clear
                </Button>
              </div>
            )}
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox
                      checked={selectedStudents.size === filteredStudents.length && filteredStudents.length > 0}
                      onCheckedChange={toggleSelectAll}
                    />
                  </TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>Last Login</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map(student => {
                  const company = getCompanyById(student.companyId || '');
                  const progress = getOverallProgress(student.id);
                  return (
                    <TableRow key={student.id} className={selectedStudents.has(student.id) ? 'bg-muted/50' : ''}>
                      <TableCell>
                        <Checkbox
                          checked={selectedStudents.has(student.id)}
                          onCheckedChange={() => toggleSelectStudent(student.id)}
                        />
                      </TableCell>
                      <TableCell className="font-medium">{student.name}</TableCell>
                      <TableCell>{student.email}</TableCell>
                      <TableCell>{company?.name || '-'}</TableCell>
                      <TableCell>
                        <Badge variant={student.status === 'active' ? 'default' : 'secondary'}>
                          {student.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={progress} className="w-16 h-2" />
                          <span className="text-sm">{progress}%</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {student.lastLoginAt?.toLocaleDateString() || 'Never'}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setSelectedStudent(student)}>
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => toggleStudentStatus(student.id)}>
                              {student.status === 'active' ? (
                                <>
                                  <Pause className="h-4 w-4 mr-2" />
                                  Pause Account
                                </>
                              ) : (
                                <>
                                  <Play className="h-4 w-4 mr-2" />
                                  Activate Account
                                </>
                              )}
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => toast.success(`Password reset sent to ${student.email}`)}>
                              <Mail className="h-4 w-4 mr-2" />
                              Send Password Reset
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Student Detail Dialog */}
        <Dialog open={!!selectedStudent} onOpenChange={() => setSelectedStudent(null)}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Student Details</DialogTitle>
            </DialogHeader>
            {selectedStudent && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg">{selectedStudent.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedStudent.email}</p>
                  <div className="flex items-center gap-2">
                    <Badge variant={selectedStudent.status === 'active' ? 'default' : 'secondary'}>
                      {selectedStudent.status}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {getCompanyById(selectedStudent.companyId || '')?.name}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-medium">Progress by Module</h4>
                  {mockModules.map(module => {
                    const moduleProgress = getModuleProgress(selectedStudent.id, module.id);
                    return (
                      <div key={module.id} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>{module.title}</span>
                          <span>{moduleProgress}%</span>
                        </div>
                        <Progress value={moduleProgress} className="h-2" />
                      </div>
                    );
                  })}
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Created</span>
                    <span>{selectedStudent.createdAt.toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Last Login</span>
                    <span>{selectedStudent.lastLoginAt?.toLocaleDateString() || 'Never'}</span>
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => {
                      toggleStudentStatus(selectedStudent.id);
                      setSelectedStudent(null);
                    }}
                  >
                    {selectedStudent.status === 'active' ? (
                      <>
                        <Pause className="h-4 w-4 mr-2" />
                        Pause Account
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 mr-2" />
                        Activate Account
                      </>
                    )}
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => {
                      toast.success(`Password reset sent to ${selectedStudent.email}`);
                      setSelectedStudent(null);
                    }}
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Reset Password
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* CSV Import Dialog */}
        <Dialog open={importDialogOpen} onOpenChange={setImportDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Import Students from CSV
              </DialogTitle>
              <DialogDescription>
                Review the students to be imported. Make sure the data looks correct.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="text-sm text-muted-foreground">
                Found {csvPreview.length} students to import
              </div>
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Company</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {csvPreview.slice(0, 10).map((row, index) => (
                      <TableRow key={index}>
                        <TableCell>{row.name}</TableCell>
                        <TableCell>{row.email}</TableCell>
                        <TableCell>{row.company || '-'}</TableCell>
                      </TableRow>
                    ))}
                    {csvPreview.length > 10 && (
                      <TableRow>
                        <TableCell colSpan={3} className="text-center text-muted-foreground">
                          ... and {csvPreview.length - 10} more
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
              <div className="text-xs text-muted-foreground">
                CSV format: Name, Email, Company (optional). First row should be headers.
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => { setImportDialogOpen(false); setCsvPreview([]); }}>
                Cancel
              </Button>
              <Button onClick={importStudents} disabled={csvPreview.length === 0}>
                <Upload className="h-4 w-4 mr-2" />
                Import {csvPreview.length} Students
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
