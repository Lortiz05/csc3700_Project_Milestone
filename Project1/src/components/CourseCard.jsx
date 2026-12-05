
function CourseCard({ course, courses = [], completed = [], onToggle }) {

    const prerequisites = course.prerequisites || [];

    // Check whether this course is completed
    const isCompleted = completed.some(
        id => String(id) === String(course.id)
    );

    // Check whether all prerequisites are completed
    const prerequisitesMet = prerequisites.every(
        prerequisiteId =>
            completed.some(
                id => String(id) === String(prerequisiteId)
            )
    );

    const isLocked = !isCompleted && !prerequisitesMet;
    const isAvailable = !isCompleted && prerequisitesMet;

    // Convert prerequisite IDs into course numbers
    function getPrerequisiteNumbers() {
        if (prerequisites.length === 0) {
            return 'None';
        }

        return prerequisites.map(id => {
            const prerequisiteCourse = courses.find(
                item => String(item.id) === String(id)
            );

            return prerequisiteCourse
                ? prerequisiteCourse.number
                : `Unknown (${id})`;
        }).join(', ');
    }

    return (
        <div className="col-md-6 mb-4">
            <div
                className="card h-100 border-3"
                style={{
                    borderColor: isLocked
                        ? 'darkgrey'
                        : isCompleted
                            ? 'green'
                            : isAvailable
                                ? '#2871D7'
                                : 'white',
                    backgroundColor: isLocked
                        ? 'lightgray'
                        : isCompleted
                            ? '#EBFBE9'
                            : 'white'
                }}
            >
                <div className="card-header d-flex justify-content-between align-items-center">
                    <h5 className="card-title text-start">
                        {course.number}
                    </h5>

                    <span className={`badge ${
                        isCompleted
                            ? 'bg-success'
                            : isAvailable
                                ? 'bg-primary'
                                : 'bg-secondary'
                    }`}>
                        {
                            isCompleted ? '✅Completed' :
                                isAvailable ? 'Available' :
                                    '🔒Locked'
                        }
                    </span>
                </div>

                <div className="card-body text-start">
                    <h4>{course.title}</h4>

                    <p className="card-text text-body-secondary">
                        <strong>Credits:</strong> {course.credits}
                    </p>

                    <p className="card-text">
                        {course.description}
                    </p>

                    <p className="card-text">
                        <strong>Prerequisites:</strong>{' '}
                        {getPrerequisiteNumbers()}
                    </p>
                </div>

                <div className="card-footer text-body-secondary">
                    <div className="form-check">
                        <input
                            className="form-check-input course-checkbox"
                            type="checkbox"
                            id={`course-${course.id}`}
                            checked={isCompleted}
                            onChange={() => onToggle(course.id)}
                            disabled={isLocked}
                        />

                        <label
                            className="form-check-label"
                            htmlFor={`course-${course.id}`}
                        >
                            {isCompleted
                                ? 'Completed'
                                : isLocked
                                    ? 'Locked'
                                    : 'Incomplete'}
                        </label>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CourseCard;
