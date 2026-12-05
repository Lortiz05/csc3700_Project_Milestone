
import { useState } from 'react';
import CourseCard from './CourseCard';

function CourseList({
                        courses = [],
                        completed = [],
                        onToggle,
                        onSave,
                        isSaving,
                        saveMessage
                    }) {

    const [activeFilter, setActiveFilter] = useState('All Courses');

    const categories = ['All Courses', 'Completed Only', 'Remaining'];

    const filteredCourses = activeFilter === 'All Courses'
        ? courses
        : activeFilter === 'Completed Only'
            ? courses.filter(course =>
                completed.some(id => String(id) === String(course.id)))
            : courses.filter(course =>
                !completed.some(id => String(id) === String(course.id)));

    return (
        <div>
            <div className='containB'>

                {categories.map(category => (
                    <button
                        key={category}
                        onClick={() => setActiveFilter(category)}
                        className='btn'
                        style={{
                            cursor: 'pointer',
                            backgroundColor: activeFilter === category
                                ? '#0070f3'
                                : '#f0f0f0',
                            color: activeFilter === category
                                ? '#fff'
                                : '#000',
                            fontWeight: activeFilter === category
                                ? 'bold'
                                : 'normal'
                        }}
                    >
                        {category}
                    </button>
                ))}

                <div style={{ marginLeft: 'auto' }}>
                    {saveMessage && (
                        <span className="text-success mt-2">
                            {saveMessage}
                        </span>
                    )}
                </div>

                <button
                    className='btn btn-success'
                    style={{ marginLeft: 'auto' }}
                    onClick={onSave}
                    disabled={isSaving}
                >
                    {isSaving ? 'Saving...' : 'Save'}
                </button>
            </div>

            {filteredCourses.length === 0 ? (
                <p>No courses were found.</p>
            ) : (
                <div className="row">
                    {filteredCourses.map(course => (
                        <CourseCard
                            key={course.id}
                            course={course}
                            courses={courses}
                            completed={completed}
                            onToggle={onToggle}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default CourseList;
