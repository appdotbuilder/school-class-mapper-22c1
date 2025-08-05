import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Student {
    id: number;
    name: string;
    nis: string;
    grade_level: number;
    gender: string;
    status: string;
    current_class?: {
        name: string;
    } | null;
    academic_year: {
        name: string;
    };
}

interface Props {
    students: {
        data: Student[];
        links: unknown[];
        meta: {
            total: number;
        };
    };
    classes: Array<{
        id: number;
        name: string;
        grade_level: number;
    }>;
    academicYears: Array<{
        id: number;
        name: string;
    }>;
    filters: {
        search?: string;
        grade?: number;
        class?: number;
        status?: string;
    };
    [key: string]: unknown;
}

export default function StudentsIndex({ students, filters }: Props) {
    const handleSearch = (search: string) => {
        router.get('/students', {
            ...filters,
            search: search || undefined,
        }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active': return 'bg-green-100 text-green-800';
            case 'inactive': return 'bg-gray-100 text-gray-800';
            case 'graduated': return 'bg-blue-100 text-blue-800';
            case 'transferred': return 'bg-yellow-100 text-yellow-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <AppShell>
            <Head title="👨‍🎓 Students" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">👨‍🎓 Students</h1>
                        <p className="text-muted-foreground">
                            Manage student records and information
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Link href="/students/create">
                            <Button>
                                ➕ Add Student
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Search */}
                <div className="flex gap-4">
                    <div className="flex-1">
                        <input
                            type="text"
                            placeholder="Search students by name or NIS..."
                            className="w-full px-4 py-2 border border-input rounded-md bg-background"
                            defaultValue={filters.search || ''}
                            onChange={(e) => {
                                const debounceTimer = setTimeout(() => {
                                    handleSearch(e.target.value);
                                }, 300);
                                return () => clearTimeout(debounceTimer);
                            }}
                        />
                    </div>
                </div>

                {/* Stats */}
                <div className="grid gap-4 md:grid-cols-4">
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-2xl font-bold">{students.meta.total}</div>
                            <p className="text-xs text-muted-foreground">Total Students</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-2xl font-bold">
                                {students.data.filter(s => s.status === 'active').length}
                            </div>
                            <p className="text-xs text-muted-foreground">Active</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-2xl font-bold">
                                {students.data.filter(s => s.current_class).length}
                            </div>
                            <p className="text-xs text-muted-foreground">Assigned to Classes</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-2xl font-bold">
                                {students.data.filter(s => !s.current_class && s.status === 'active').length}
                            </div>
                            <p className="text-xs text-muted-foreground">Unassigned</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Students List */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {students.data.map((student) => (
                        <Card key={student.id} className="hover:shadow-md transition-shadow">
                            <CardHeader className="pb-3">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <CardTitle className="text-lg">{student.name}</CardTitle>
                                        <CardDescription>
                                            NIS: {student.nis} • Grade {student.grade_level}
                                        </CardDescription>
                                    </div>
                                    <Badge className={getStatusColor(student.status)}>
                                        {student.status}
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Gender:</span>
                                    <span className="capitalize">{student.gender}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Class:</span>
                                    <span>
                                        {student.current_class?.name || (
                                            <span className="text-yellow-600">Unassigned</span>
                                        )}
                                    </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Academic Year:</span>
                                    <span>{student.academic_year.name}</span>
                                </div>
                                <div className="flex gap-2 pt-2">
                                    <Link href={`/students/${student.id}`}>
                                        <Button size="sm" variant="outline" className="flex-1">
                                            👁️ View
                                        </Button>
                                    </Link>
                                    <Link href={`/students/${student.id}/edit`}>
                                        <Button size="sm" variant="outline" className="flex-1">
                                            ✏️ Edit
                                        </Button>
                                    </Link>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {students.data.length === 0 && (
                    <Card>
                        <CardContent className="pt-6 text-center">
                            <div className="text-6xl mb-4">👨‍🎓</div>
                            <h3 className="text-lg font-semibold mb-2">No Students Found</h3>
                            <p className="text-muted-foreground mb-4">
                                {filters.search ? 'No students match your search criteria.' : 'Get started by adding your first student.'}
                            </p>
                            <Link href="/students/create">
                                <Button>
                                    ➕ Add First Student
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                )}

                {/* Pagination would go here */}
            </div>
        </AppShell>
    );
}