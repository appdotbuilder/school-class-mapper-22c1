import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

interface Student {
    id: number;
    name: string;
    nis: string;
    grade_level: number;
    current_class_id: number | null;
    current_class?: {
        id: number;
        name: string;
    } | null;
}

interface SchoolClass {
    id: number;
    name: string;
    grade_level: number;
    max_capacity: number;
    homeroom_teacher?: {
        name: string;
    } | null;
    students: Student[];
}

interface AcademicYear {
    id: number;
    name: string;
}

interface Props {
    activeAcademicYear: AcademicYear | null;
    academicYears: AcademicYear[];
    selectedGrade: number;
    classes: SchoolClass[];
    students: Student[];
    unassignedStudents: Student[];
    filters: {
        academic_year_id?: number;
        grade_level?: number;
    };
    error?: string;
    [key: string]: unknown;
}

export default function ClassMappingIndex({ 
    activeAcademicYear, 
    academicYears, 
    selectedGrade, 
    classes, 
    students,
    unassignedStudents,
    filters,
    error 
}: Props) {
    const [draggedStudent, setDraggedStudent] = useState<Student | null>(null);

    const handleGradeChange = (grade: string) => {
        router.get('/class-mapping', {
            ...filters,
            grade_level: parseInt(grade),
        }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleAcademicYearChange = (yearId: string) => {
        router.get('/class-mapping', {
            ...filters,
            academic_year_id: parseInt(yearId),
        }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleAssignStudent = (studentId: number, classId: number) => {
        router.post('/class-mapping/assign', {
            student_id: studentId,
            class_id: classId,
        }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleRemoveStudent = (studentId: number) => {
        router.delete('/class-mapping/remove', {
            data: { student_id: studentId },
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleAutoAssign = () => {
        if (!activeAcademicYear) return;
        
        router.put('/class-mapping/auto-assign', {
            academic_year_id: activeAcademicYear.id,
            grade_level: selectedGrade,
        }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleDragStart = (student: Student) => {
        setDraggedStudent(student);
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    const handleDrop = (e: React.DragEvent, classId: number) => {
        e.preventDefault();
        if (draggedStudent) {
            handleAssignStudent(draggedStudent.id, classId);
            setDraggedStudent(null);
        }
    };

    const getClassOccupancyColor = (current: number, max: number) => {
        const percentage = (current / max) * 100;
        if (percentage >= 100) return 'bg-red-500';
        if (percentage >= 90) return 'bg-yellow-500';
        if (percentage >= 70) return 'bg-blue-500';
        return 'bg-green-500';
    };

    if (error) {
        return (
            <AppShell>
                <Head title="Class Mapping" />
                <div className="flex items-center justify-center min-h-[400px]">
                    <Card className="w-full max-w-md">
                        <CardHeader>
                            <CardTitle className="text-red-600">⚠️ Error</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p>{error}</p>
                        </CardContent>
                    </Card>
                </div>
            </AppShell>
        );
    }

    return (
        <AppShell>
            <Head title="🎯 Class Mapping" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">🎯 Class Mapping</h1>
                        <p className="text-muted-foreground">
                            Assign students to classes using drag-and-drop or manual selection
                        </p>
                    </div>
                    
                    <div className="flex gap-2">
                        <Button
                            onClick={handleAutoAssign}
                            disabled={unassignedStudents.length === 0}
                            variant="outline"
                        >
                            🤖 Auto Assign
                        </Button>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex gap-4">
                    <div className="w-48">
                        <Select 
                            value={activeAcademicYear?.id.toString() || ''} 
                            onValueChange={handleAcademicYearChange}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select Academic Year" />
                            </SelectTrigger>
                            <SelectContent>
                                {academicYears.map((year) => (
                                    <SelectItem key={year.id} value={year.id.toString()}>
                                        {year.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="w-32">
                        <Select value={selectedGrade.toString()} onValueChange={handleGradeChange}>
                            <SelectTrigger>
                                <SelectValue placeholder="Grade" />
                            </SelectTrigger>
                            <SelectContent>
                                {[1, 2, 3, 4, 5, 6].map((grade) => (
                                    <SelectItem key={grade} value={grade.toString()}>
                                        Grade {grade}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid gap-4 md:grid-cols-4">
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-2xl font-bold">{students.length}</div>
                            <p className="text-xs text-muted-foreground">Total Students</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-2xl font-bold">{classes.length}</div>
                            <p className="text-xs text-muted-foreground">Available Classes</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-2xl font-bold">{unassignedStudents.length}</div>
                            <p className="text-xs text-muted-foreground">Unassigned</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-2xl font-bold">
                                {students.length - unassignedStudents.length}
                            </div>
                            <p className="text-xs text-muted-foreground">Assigned</p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-6 lg:grid-cols-4">
                    {/* Unassigned Students */}
                    <Card className="lg:col-span-1">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                👥 Unassigned Students
                                <Badge variant="secondary">{unassignedStudents.length}</Badge>
                            </CardTitle>
                            <CardDescription>
                                Drag students to classes or use manual assignment
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2 max-h-96 overflow-y-auto">
                            {unassignedStudents.map((student) => (
                                <div
                                    key={student.id}
                                    draggable
                                    onDragStart={() => handleDragStart(student)}
                                    className="flex items-center justify-between p-3 border rounded-lg cursor-move hover:bg-muted/50 transition-colors"
                                >
                                    <div>
                                        <p className="font-medium">{student.name}</p>
                                        <p className="text-sm text-muted-foreground">NIS: {student.nis}</p>
                                    </div>
                                    <span className="text-xl">📚</span>
                                </div>
                            ))}
                            {unassignedStudents.length === 0 && (
                                <p className="text-center text-muted-foreground py-8">
                                    🎉 All students are assigned!
                                </p>
                            )}
                        </CardContent>
                    </Card>

                    {/* Classes */}
                    <div className="lg:col-span-3">
                        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {classes.map((schoolClass) => (
                                <Card
                                    key={schoolClass.id}
                                    className="transition-colors hover:bg-muted/20"
                                    onDragOver={handleDragOver}
                                    onDrop={(e) => handleDrop(e, schoolClass.id)}
                                >
                                    <CardHeader className="pb-3">
                                        <div className="flex items-center justify-between">
                                            <CardTitle className="text-lg">🏛️ {schoolClass.name}</CardTitle>
                                            <Badge variant="outline">
                                                {schoolClass.students.length}/{schoolClass.max_capacity}
                                            </Badge>
                                        </div>
                                        {schoolClass.homeroom_teacher && (
                                            <CardDescription>
                                                👩‍🏫 {schoolClass.homeroom_teacher.name}
                                            </CardDescription>
                                        )}
                                        
                                        {/* Capacity bar */}
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <div
                                                className={`h-2 rounded-full transition-all ${getClassOccupancyColor(
                                                    schoolClass.students.length,
                                                    schoolClass.max_capacity
                                                )}`}
                                                style={{
                                                    width: `${Math.min(
                                                        (schoolClass.students.length / schoolClass.max_capacity) * 100,
                                                        100
                                                    )}%`,
                                                }}
                                            ></div>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-2 max-h-64 overflow-y-auto">
                                        {schoolClass.students.map((student) => (
                                            <div
                                                key={student.id}
                                                className="flex items-center justify-between p-2 bg-muted/50 rounded"
                                            >
                                                <div>
                                                    <p className="font-medium text-sm">{student.name}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        NIS: {student.nis}
                                                    </p>
                                                </div>
                                                <Button
                                                    size="sm"
                                                    variant="ghost"
                                                    onClick={() => handleRemoveStudent(student.id)}
                                                    className="h-6 w-6 p-0 hover:bg-red-100 hover:text-red-600"
                                                >
                                                    ✕
                                                </Button>
                                            </div>
                                        ))}
                                        {schoolClass.students.length === 0 && (
                                            <p className="text-center text-muted-foreground py-4 text-sm">
                                                Drop students here
                                            </p>
                                        )}
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                        
                        {classes.length === 0 && (
                            <Card>
                                <CardContent className="pt-6 text-center">
                                    <p className="text-muted-foreground">
                                        No classes found for Grade {selectedGrade}.{' '}
                                        <a href="/classes/create" className="text-primary hover:underline">
                                            Create a class
                                        </a>{' '}
                                        to get started.
                                    </p>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </AppShell>
    );
}