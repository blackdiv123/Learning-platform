import { useParams, Link, useNavigate } from 'react-router-dom';
import { courses } from '../data/courses';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, CheckCircle2, Code2, BookOpen, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function CourseDetail() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const course = courses.find(c => c.id === courseId);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [showExercise, setShowExercise] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  useEffect(() => {
    if (course && lessonId) {
      const index = course.lessons.findIndex(l => l.id === lessonId);
      if (index !== -1) setCurrentLessonIndex(index);
    }
  }, [course, lessonId]);

  if (!course) return <div className="p-20 text-center">Course not found</div>;

  const currentLesson = course.lessons[currentLessonIndex];

  const handleNext = () => {
    if (currentLessonIndex < course.lessons.length - 1) {
      const nextLesson = course.lessons[currentLessonIndex + 1];
      navigate(`/course/${course.id}/${nextLesson.id}`);
    }
  };

  const handlePrev = () => {
    if (currentLessonIndex > 0) {
      const prevLesson = course.lessons[currentLessonIndex - 1];
      navigate(`/course/${course.id}/${prevLesson.id}`);
    }
  };

  const checkAnswer = () => {
    if (currentLesson.exercise) {
      const correct = userAnswer.toLowerCase().trim() === currentLesson.exercise.answer.toLowerCase().trim();
      setIsCorrect(correct);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Course Sub-nav */}
      <div className="bg-white border-b border-gray-100 py-2 px-4 sticky top-16 z-40 overflow-x-auto whitespace-nowrap scrollbar-hide">
        <div className="max-w-[1400px] mx-auto flex items-center gap-6 text-xs font-black tracking-widest">
          <Link to="/" className="hover:text-brand-turquoise transition-colors">HOME</Link>
          {courses.map(c => (
            <Link 
              key={c.id} 
              to={`/course/${c.id}`}
              className={`hover:text-brand-turquoise transition-colors ${c.id === courseId ? 'text-brand-turquoise border-b-2 border-brand-turquoise pb-1' : 'text-gray-400'}`}
            >
              {c.title.toUpperCase()}
            </Link>
          ))}
        </div>
      </div>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col w-72 bg-gray-50 border-r border-gray-100 h-[calc(100vh-112px)] sticky top-[112px] overflow-y-auto scrollbar-hide">
          <div className="p-6">
            <h3 className="text-xl font-black tracking-tighter mb-6 text-brand-gradient">{course.title} Tutorial</h3>
            <div className="space-y-1">
              {course.lessons.map((lesson, idx) => (
                <Link
                  key={lesson.id}
                  to={`/course/${course.id}/${lesson.id}`}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                    idx === currentLessonIndex 
                      ? 'bg-brand-gradient text-white shadow-lg shadow-brand-turquoise/20' 
                      : 'text-gray-500 hover:bg-gray-200 hover:text-gray-900'
                  }`}
                >
                  {lesson.title}
                </Link>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-12 max-w-5xl mx-auto w-full">
          <motion.div
            key={currentLesson.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
              <h1 className="text-4xl md:text-6xl font-black tracking-tighter">{currentLesson.title}</h1>
              
              <div className="flex items-center gap-3">
                <button 
                  onClick={handlePrev}
                  disabled={currentLessonIndex === 0}
                  className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-full hover:bg-gray-200 disabled:opacity-30 transition-all active:scale-90"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button 
                  onClick={handleNext}
                  disabled={currentLessonIndex === course.lessons.length - 1}
                  className="flex items-center justify-center w-12 h-12 bg-brand-gradient text-white rounded-full hover:shadow-lg hover:shadow-brand-turquoise/20 disabled:opacity-30 transition-all active:scale-90"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="prose prose-xl max-w-none text-gray-600 mb-16 leading-relaxed">
              <p>{currentLesson.content}</p>
            </div>

            {currentLesson.codeExample && (
              <div className="mb-16 group">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-black tracking-tighter flex items-center gap-3">
                    <Code2 className="w-8 h-8 text-brand-turquoise" /> Code Example
                  </h3>
                  <Link 
                    to={`/try/${course.id}/${currentLesson.id}`}
                    className="px-6 py-2 bg-gray-100 rounded-full text-sm font-bold hover:bg-brand-gradient hover:text-white transition-all flex items-center gap-2"
                  >
                    Try it Yourself <Play className="w-3 h-3" />
                  </Link>
                </div>
                <div className="bg-gray-900 rounded-[2rem] p-8 font-mono text-sm overflow-x-auto shadow-2xl relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-brand-gradient opacity-50"></div>
                  <pre className="text-brand-aqua leading-relaxed">{currentLesson.codeExample}</pre>
                </div>
              </div>
            )}

            {currentLesson.exercise && (
              <div className="bg-gray-50 rounded-[2.5rem] p-8 md:p-12 mb-16 border border-gray-100">
                <h3 className="text-3xl font-black tracking-tighter mb-8 flex items-center gap-3">
                  <HelpCircle className="w-10 h-10 text-brand-turquoise" /> Test Your Knowledge
                </h3>
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Exercise Question</p>
                  <p className="text-xl font-bold mb-8 text-gray-800">{currentLesson.exercise.question}</p>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <input 
                      type="text" 
                      value={userAnswer}
                      onChange={(e) => setUserAnswer(e.target.value)}
                      placeholder="Type your answer here..."
                      className="flex-1 bg-gray-50 border-2 border-transparent focus:border-brand-turquoise/30 focus:bg-white px-6 py-4 rounded-2xl text-lg font-medium outline-none transition-all"
                    />
                    <button 
                      onClick={checkAnswer}
                      className="bg-brand-gradient text-white px-10 py-4 rounded-2xl font-black tracking-tight hover:shadow-xl hover:shadow-brand-turquoise/20 transition-all active:scale-95"
                    >
                      SUBMIT
                    </button>
                  </div>
                  
                  <AnimatePresence>
                    {isCorrect !== null && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className={`mt-6 p-6 rounded-2xl flex items-center gap-3 font-bold text-lg ${
                          isCorrect ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                        }`}
                      >
                        {isCorrect ? (
                          <><CheckCircle2 className="w-6 h-6" /> Perfect! You got it right.</>
                        ) : (
                          <>That's not quite right. Try again!</>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            )}

            <div className="border-t border-gray-100 pt-16 flex flex-col sm:flex-row justify-between items-center gap-8">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-brand-gradient text-white rounded-2xl flex items-center justify-center shadow-lg shadow-brand-turquoise/20">
                  <BookOpen className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Next Up</p>
                  <p className="text-2xl font-black tracking-tight text-gray-900">
                    {currentLessonIndex < course.lessons.length - 1 
                      ? course.lessons[currentLessonIndex + 1].title 
                      : 'Tutorial Completed!'}
                  </p>
                </div>
              </div>
              <button 
                onClick={handleNext}
                disabled={currentLessonIndex === course.lessons.length - 1}
                className="w-full sm:w-auto bg-gray-900 text-white px-12 py-5 rounded-2xl font-black tracking-tight hover:bg-brand-dark transition-all shadow-xl active:scale-95 disabled:opacity-30"
              >
                CONTINUE
              </button>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
