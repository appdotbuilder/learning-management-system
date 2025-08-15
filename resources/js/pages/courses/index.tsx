import React from 'react';
import { AppShell } from '@/components/app-shell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from '@inertiajs/react';

interface Course {
    id: number;
    name: string;
    description: string;
    code: string;
    status: string;
    teacher?: {
        name: string;
    };
    students_count?: number;
    lessons_count: number;
    assignments_count: number;
    quizzes_count: number;
}

interface Props {
    courses: {
        data: Course[];
        current_page: number;
        last_page: number;
        from: number;
        to: number;
        total: number;
    };
    [key: string]: unknown;
}

export default function CoursesIndex({ courses }: Props) {
    const isTeacher = courses.data.some(course => course.students_count !== undefined);

    return (
        <AppShell>
            <div className="p-6">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">
                            📚 {isTeacher ? 'My Courses' : 'Enrolled Courses'}
                        </h1>
                        <p className="text-gray-600">
                            {isTeacher ? 'Manage your courses and track student progress' : 'Access your learning materials and assignments'}
                        </p>
                    </div>
                    {isTeacher && (
                        <Link href="/courses/create">
                            <Button>
                                ➕ Create Course
                            </Button>
                        </Link>
                    )}
                </div>

                {courses.data.length === 0 ? (
                    <Card>
                        <CardContent className="text-center py-12">
                            <div className="text-6xl mb-4">📚</div>
                            <h3 className="text-xl font-semibold mb-2">
                                {isTeacher ? 'No courses created yet' : 'No courses enrolled yet'}
                            </h3>
                            <p className="text-gray-600 mb-6">
                                {isTeacher 
                                    ? 'Create your first course to start teaching students.'
                                    : 'Browse available courses and enroll to start learning.'
                                }
                            </p>
                            {isTeacher ? (
                                <Link href="/courses/create">
                                    <Button>Create Your First Course</Button>
                                </Link>
                            ) : (
                                <Button variant="outline">Browse Available Courses</Button>
                            )}
                        </CardContent>
                    </Card>
                ) : (
                    <>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                            {courses.data.map((course) => (
                                <Card key={course.id} className="hover:shadow-lg transition-shadow">
                                    <CardHeader>
                                        <div className="flex justify-between items-start mb-2">
                                            <div className="flex-1">
                                                <CardTitle className="text-lg mb-1">{course.name}</CardTitle>
                                                <div className="flex items-center space-x-2">
                                                    <span className="text-sm text-gray-600">{course.code}</span>
                                                    <span className={`px-2 py-1 rounded-full text-xs ${
                                                        course.status === 'active' 
                                                            ? 'bg-green-100 text-green-800' 
                                                            : 'bg-gray-100 text-gray-800'
                                                    }`}>
                                                        {course.status}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        {course.teacher && (
                                            <CardDescription>
                                                👨‍🏫 {course.teacher.name}
                                            </CardDescription>
                                        )}
                                        <CardDescription className="line-clamp-2">
                                            {course.description}
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-3">
                                            <div className="flex flex-wrap gap-2 text-sm text-gray-600">
                                                {isTeacher && (
                                                    <span className="flex items-center">
                                                        👨‍🎓 {course.students_count} students
                                                    </span>
                                                )}
                                                <span className="flex items-center">
                                                    📄 {course.lessons_count} lessons
                                                </span>
                                                <span className="flex items-center">
                                                    📝 {course.assignments_count} assignments
                                                </span>
                                                <span className="flex items-center">
                                                    🧩 {course.quizzes_count} quizzes
                                                </span>
                                            </div>
                                            <div className="flex space-x-2">
                                                <Link href={`/courses/${course.id}`} className="flex-1">
                                                    <Button variant="outline" className="w-full">
                                                        👁️ View Course
                                                    </Button>
                                                </Link>
                                                {isTeacher && (
                                                    <Link href={`/courses/${course.id}/edit`}>
                                                        <Button variant="ghost" size="sm">
                                                            ✏️
                                                        </Button>
                                                    </Link>
                                                )}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        {/* Pagination */}
                        {courses.last_page > 1 && (
                            <div className="flex justify-center items-center space-x-4">
                                <p className="text-sm text-gray-600">
                                    Showing {courses.from} to {courses.to} of {courses.total} courses
                                </p>
                                <div className="flex space-x-2">
                                    {courses.current_page > 1 && (
                                        <Button variant="outline" size="sm">
                                            Previous
                                        </Button>
                                    )}
                                    {courses.current_page < courses.last_page && (
                                        <Button variant="outline" size="sm">
                                            Next
                                        </Button>
                                    )}
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </AppShell>
    );
}