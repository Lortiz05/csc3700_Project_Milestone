
import useFetch from '../hooks/useFetch';
import CourseList from '../components/CourseList.jsx';
import { useEffect, useState } from 'react';
import ProgressSummary from '../components/ProgressSummary.jsx';

function HomePage() {
    const BASE_URL = import.meta.env.VITE_API_BASE_URL;

    // Fetch courses from the Express API
    const { data, isPending, error } = useFetch(
        `${BASE_URL}/api/courses`
    );

    // Fetch saved completions from the Express API
    const { data: savedCompletions } = useFetch(
        `${BASE_URL}/api/completions`
    );

    const courses = Array.isArray(data) ? data : [];

    const [completed, setIsCompleted] = useState([]);
    const [isSaving, setIsSaving] = useState(false);
    const [saveMessage, setSaveMessage] = useState('');

    // Load saved completions into React state
    useEffect(() => {
        if (Array.isArray(savedCompletions)) {
            setIsCompleted(savedCompletions);
        }
    }, [savedCompletions]);

    const toggleCourse = (courseId) => {
        const course = courses.find(
            item => String(item.id) === String(courseId)
        );

        if (!course) return;

        setIsCompleted(prev => {
            // Check whether this course is already completed
            const isAlreadyCompleted = prev.some(
                id => String(id) === String(courseId)
            );

            // If completed, uncheck it and all dependent courses
            //tells it to uncheck any other courses if csc3700 for example is set as incomplete,
            // then the matching preReq_Id courses are also going to be unchecked if that makes sense.
            if (isAlreadyCompleted) {
                const idsToRemove = new Set([String(courseId)]);

                let changed = true;

                while (changed) {
                    changed = false;

                    courses.forEach(item => {
                        const dependsOnRemovedCourse =
                            (item.prerequisites || []).some(
                                id => idsToRemove.has(String(id))
                            );

                        if (
                            dependsOnRemovedCourse &&
                            !idsToRemove.has(String(item.id))
                        ) {
                            idsToRemove.add(String(item.id));
                            changed = true;
                        }
                    });
                }

                return prev.filter(
                    id => !idsToRemove.has(String(id))
                );
            }

            // Check that all prerequisites are completed first
            const prerequisitesMet =
                (course.prerequisites || []).every(
                    prerequisiteId =>
                        prev.some(
                            id => String(id) === String(prerequisiteId)
                        )
                );

            // Don't complete a locked course
            if (!prerequisitesMet) return prev;

            return [...prev, course.id];
        });
    };

    // Save completion IDs to the Express API
    const handleSave = async () => {
        setIsSaving(true);
        setSaveMessage('');

        try {
            const token = localStorage.getItem('accessToken');
            const response = await fetch(
                `${BASE_URL}/api/completions`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(completed)
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.error || 'Failed to save completions'
                );
            }

            setSaveMessage('Progress saved successfully!');
        } catch (err) {
            setSaveMessage(`Error saving progress: ${err.message}`);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div>
            {isPending && (
                <div className="text-muted">Loading courses...</div>
            )}

            {error && (
                <div className="text-danger">
                    Error loading courses: {String(error)}
                </div>
            )}

            {!isPending && !error && (
                <ProgressSummary
                    courses={courses}
                    completed={completed}
                />
            )}

            {!isPending && !error && (
                <CourseList
                    courses={courses}
                    completed={completed}
                    onToggle={toggleCourse}
                    onSave={handleSave}
                    isSaving={isSaving}
                    saveMessage={saveMessage}
                />
            )}
        </div>
    );
}

export default HomePage;
