import React from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface AcademicYear {
    id: number;
    name: string;
}

interface Props {
    academicYears: AcademicYear[];
    [key: string]: unknown;
}

export default function CreateStudent({ academicYears }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        nis: '',
        grade_level: 1,
        birth_date: '',
        gender: 'male',
        photo: null as File | null,
        address: '',
        parent_name: '',
        parent_phone: '',
        academic_year_id: academicYears[0]?.id || '',
        status: 'active',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/students', {
            forceFormData: true,
        });
    };

    return (
        <AppShell>
            <Head title="➕ Add Student" />
            
            <div className="max-w-4xl mx-auto space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">➕ Add New Student</h1>
                    <p className="text-muted-foreground">
                        Enter student information to add them to the system
                    </p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Student Information</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid gap-6 md:grid-cols-2">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Full Name *</label>
                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="w-full px-3 py-2 border border-input rounded-md bg-background"
                                        placeholder="Enter student's full name"
                                        required
                                    />
                                    {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium">NIS (Student ID) *</label>
                                    <input
                                        type="text"
                                        value={data.nis}
                                        onChange={(e) => setData('nis', e.target.value)}
                                        className="w-full px-3 py-2 border border-input rounded-md bg-background"
                                        placeholder="Enter NIS number"
                                        required
                                    />
                                    {errors.nis && <p className="text-sm text-red-600">{errors.nis}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Grade Level *</label>
                                    <select
                                        value={data.grade_level}
                                        onChange={(e) => setData('grade_level', parseInt(e.target.value))}
                                        className="w-full px-3 py-2 border border-input rounded-md bg-background"
                                        required
                                    >
                                        {[1, 2, 3, 4, 5, 6].map((grade) => (
                                            <option key={grade} value={grade}>
                                                Grade {grade}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.grade_level && <p className="text-sm text-red-600">{errors.grade_level}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Birth Date *</label>
                                    <input
                                        type="date"
                                        value={data.birth_date}
                                        onChange={(e) => setData('birth_date', e.target.value)}
                                        className="w-full px-3 py-2 border border-input rounded-md bg-background"
                                        required
                                    />
                                    {errors.birth_date && <p className="text-sm text-red-600">{errors.birth_date}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Gender *</label>
                                    <select
                                        value={data.gender}
                                        onChange={(e) => setData('gender', e.target.value)}
                                        className="w-full px-3 py-2 border border-input rounded-md bg-background"
                                        required
                                    >
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                    </select>
                                    {errors.gender && <p className="text-sm text-red-600">{errors.gender}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Academic Year *</label>
                                    <select
                                        value={data.academic_year_id}
                                        onChange={(e) => setData('academic_year_id', parseInt(e.target.value))}
                                        className="w-full px-3 py-2 border border-input rounded-md bg-background"
                                        required
                                    >
                                        {academicYears.map((year) => (
                                            <option key={year.id} value={year.id}>
                                                {year.name}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.academic_year_id && <p className="text-sm text-red-600">{errors.academic_year_id}</p>}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">Photo</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setData('photo', e.target.files?.[0] || null)}
                                    className="w-full px-3 py-2 border border-input rounded-md bg-background"
                                />
                                <p className="text-xs text-muted-foreground">Upload student photo (optional, max 2MB)</p>
                                {errors.photo && <p className="text-sm text-red-600">{errors.photo}</p>}
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">Address</label>
                                <textarea
                                    value={data.address}
                                    onChange={(e) => setData('address', e.target.value)}
                                    className="w-full px-3 py-2 border border-input rounded-md bg-background"
                                    rows={3}
                                    placeholder="Enter student's home address"
                                />
                                {errors.address && <p className="text-sm text-red-600">{errors.address}</p>}
                            </div>

                            <div className="grid gap-6 md:grid-cols-2">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Parent/Guardian Name</label>
                                    <input
                                        type="text"
                                        value={data.parent_name}
                                        onChange={(e) => setData('parent_name', e.target.value)}
                                        className="w-full px-3 py-2 border border-input rounded-md bg-background"
                                        placeholder="Enter parent or guardian name"
                                    />
                                    {errors.parent_name && <p className="text-sm text-red-600">{errors.parent_name}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Parent/Guardian Phone</label>
                                    <input
                                        type="tel"
                                        value={data.parent_phone}
                                        onChange={(e) => setData('parent_phone', e.target.value)}
                                        className="w-full px-3 py-2 border border-input rounded-md bg-background"
                                        placeholder="Enter phone number"
                                    />
                                    {errors.parent_phone && <p className="text-sm text-red-600">{errors.parent_phone}</p>}
                                </div>
                            </div>

                            <div className="flex gap-4 pt-6">
                                <Button type="submit" disabled={processing}>
                                    {processing ? '⏳ Creating...' : '✅ Create Student'}
                                </Button>
                                <Button 
                                    type="button" 
                                    variant="outline"
                                    onClick={() => router.get('/students')}
                                >
                                    ❌ Cancel
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppShell>
    );
}