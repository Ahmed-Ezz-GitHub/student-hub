import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { mockStudents, mockExamResults, mockBehavioralEvaluations, mockComplaintsAndNotes, mockStudentSkills } from '../data/mockData';
import { 
  Users, 
  BookOpen, 
  Plus, 
  Edit, 
  Trash2, 
  Search,
  Filter,
  Calendar,
  Award,
  AlertTriangle,
  TrendingUp
} from 'lucide-react';

const SchoolDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('students');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  // Filter students based on search
  const filteredStudents = mockStudents.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.grade.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get school's students
  const schoolStudents = mockStudents.filter(student => student.schoolId === user?.schoolId);

  const handleAddExamResult = (studentId) => {
    // In a real app, this would open a form or modal
    alert('Add Exam Result form would open here for student ' + studentId);
  };

  const handleAddEvaluation = (studentId) => {
    // In a real app, this would open a form or modal
    alert('Add Evaluation form would open here for student ' + studentId);
  };

  const handleAddNote = (studentId) => {
    // In a real app, this would open a form or modal
    alert('Add Note/Complaint form would open here for student ' + studentId);
  };

  const handleAddSkill = (studentId) => {
    // In a real app, this would open a form or modal
    alert('Add Skill form would open here for student ' + studentId);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h1 className="text-2xl font-bold text-gray-900">School Dashboard</h1>
        <p className="text-gray-600 mt-1">Manage student evaluations and academic records</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-primary-100 text-sm">Total Students</p>
              <p className="text-2xl font-bold">{schoolStudents.length}</p>
            </div>
            <Users className="h-8 w-8 text-primary-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-secondary-500 to-secondary-600 text-white rounded-lg p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-secondary-100 text-sm">Exam Records</p>
              <p className="text-2xl font-bold">{mockExamResults.length}</p>
            </div>
            <BookOpen className="h-8 w-8 text-secondary-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-lg p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-100 text-sm">Evaluations</p>
              <p className="text-2xl font-bold">{mockBehavioralEvaluations.length}</p>
            </div>
            <Award className="h-8 w-8 text-amber-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Notes & Alerts</p>
              <p className="text-2xl font-bold">{mockComplaintsAndNotes.length}</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-purple-200" />
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            <button
              onClick={() => setActiveTab('students')}
              className={`py-4 px-6 text-sm font-medium border-b-2 ${
                activeTab === 'students'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Users className="inline-block h-4 w-4 mr-2" />
              Students
            </button>
            <button
              onClick={() => setActiveTab('exams')}
              className={`py-4 px-6 text-sm font-medium border-b-2 ${
                activeTab === 'exams'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <BookOpen className="inline-block h-4 w-4 mr-2" />
              Exam Results
            </button>
            <button
              onClick={() => setActiveTab('evaluations')}
              className={`py-4 px-6 text-sm font-medium border-b-2 ${
                activeTab === 'evaluations'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Award className="inline-block h-4 w-4 mr-2" />
              Evaluations
            </button>
            <button
              onClick={() => setActiveTab('notes')}
              className={`py-4 px-6 text-sm font-medium border-b-2 ${
                activeTab === 'notes'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <AlertTriangle className="inline-block h-4 w-4 mr-2" />
              Notes & Alerts
            </button>
          </nav>
        </div>

        <div className="p-6">
          {/* Search Bar */}
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-input pl-10"
              />
            </div>
            <button className="btn-secondary flex items-center space-x-2">
              <Filter className="h-4 w-4" />
              <span>Filter</span>
            </button>
          </div>

          {/* Students Tab */}
          {activeTab === 'students' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">All Students</h3>
                <button className="btn-primary flex items-center space-x-2">
                  <Plus className="h-4 w-4" />
                  <span>Add Student</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {schoolStudents.map((student) => (
                  <div key={student.id} className="card">
                    <div className="flex items-center space-x-3 mb-4">
                      <img
                        src={student.avatar}
                        alt={student.name}
                        className="h-12 w-12 rounded-full"
                      />
                      <div>
                        <h4 className="font-medium text-gray-900">{student.name}</h4>
                        <p className="text-sm text-gray-600">{student.grade}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <button
                        onClick={() => handleAddExamResult(student.id)}
                        className="w-full btn-secondary text-sm flex items-center justify-center space-x-2"
                      >
                        <BookOpen className="h-4 w-4" />
                        <span>Add Exam Result</span>
                      </button>
                      <button
                        onClick={() => handleAddEvaluation(student.id)}
                        className="w-full btn-secondary text-sm flex items-center justify-center space-x-2"
                      >
                        <Award className="h-4 w-4" />
                        <span>Add Evaluation</span>
                      </button>
                      <button
                        onClick={() => handleAddNote(student.id)}
                        className="w-full btn-secondary text-sm flex items-center justify-center space-x-2"
                      >
                        <AlertTriangle className="h-4 w-4" />
                        <span>Add Note/Alert</span>
                      </button>
                      <button
                        onClick={() => handleAddSkill(student.id)}
                        className="w-full btn-secondary text-sm flex items-center justify-center space-x-2"
                      >
                        <TrendingUp className="h-4 w-4" />
                        <span>Add Skill</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Exam Results Tab */}
          {activeTab === 'exams' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">Recent Exam Results</h3>
                <button className="btn-primary flex items-center space-x-2">
                  <Plus className="h-4 w-4" />
                  <span>Add Exam Result</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Student
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Subject
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Exam
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Score
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Grade
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {mockExamResults.map((result) => {
                      const student = mockStudents.find(s => s.id === result.studentId);
                      return (
                        <tr key={result.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {student?.name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {result.subject}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {result.examName}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            <span className={`font-medium ${
                              result.score >= 85 ? 'text-green-600' : 
                              result.score >= 75 ? 'text-yellow-600' : 'text-red-600'
                            }`}>
                              {result.score}%
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              result.grade.startsWith('A') ? 'bg-green-100 text-green-800' :
                              result.grade.startsWith('B') ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {result.grade}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(result.date).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            <div className="flex space-x-2">
                              <button className="text-blue-600 hover:text-blue-900">
                                <Edit className="h-4 w-4" />
                              </button>
                              <button className="text-red-600 hover:text-red-900">
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Evaluations Tab */}
          {activeTab === 'evaluations' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">Behavioral Evaluations</h3>
                <button className="btn-primary flex items-center space-x-2">
                  <Plus className="h-4 w-4" />
                  <span>Add Evaluation</span>
                </button>
              </div>

              <div className="space-y-4">
                {mockBehavioralEvaluations.map((evaluation) => {
                  const student = mockStudents.find(s => s.id === evaluation.studentId);
                  return (
                    <div key={evaluation.id} className="card">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-medium text-gray-900">{student?.name}</h4>
                          <p className="text-sm text-gray-600">{evaluation.category}</p>
                          <div className="flex items-center space-x-2 mt-2">
                            <div className="flex">
                              {[...Array(evaluation.maxRating)].map((_, i) => (
                                <div
                                  key={i}
                                  className={`h-4 w-4 rounded-full mr-1 ${
                                    i < evaluation.rating ? 'bg-yellow-400' : 'bg-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-gray-600">
                              {evaluation.rating}/{evaluation.maxRating}
                            </span>
                          </div>
                          <p className="text-sm text-gray-700 mt-2">{evaluation.comments}</p>
                          <p className="text-xs text-gray-500 mt-2">
                            {evaluation.teacher} • {new Date(evaluation.date).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          <button className="text-blue-600 hover:text-blue-900">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button className="text-red-600 hover:text-red-900">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Notes & Alerts Tab */}
          {activeTab === 'notes' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">Notes & Alerts</h3>
                <button className="btn-primary flex items-center space-x-2">
                  <Plus className="h-4 w-4" />
                  <span>Add Note/Alert</span>
                </button>
              </div>

              <div className="space-y-4">
                {mockComplaintsAndNotes.map((item) => {
                  const student = mockStudents.find(s => s.id === item.studentId);
                  return (
                    <div key={item.id} className="card">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          <div className="flex-shrink-0">
                            {item.type === 'complaint' ? (
                              <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
                            ) : (
                              <Calendar className="h-5 w-5 text-blue-500 mt-0.5" />
                            )}
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{item.title}</h4>
                            <p className="text-sm text-gray-600 mt-1">{student?.name}</p>
                            <p className="text-sm text-gray-700 mt-2">{item.content}</p>
                            <div className="flex items-center space-x-4 mt-3">
                              <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                                item.type === 'complaint' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
                              }`}>
                                {item.type}
                              </span>
                              <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                                item.priority === 'high' ? 'bg-red-100 text-red-800' :
                                item.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-green-100 text-green-800'
                              }`}>
                                {item.priority} priority
                              </span>
                              <span className="text-xs text-gray-500">
                                {item.teacher} • {new Date(item.date).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <button className="text-blue-600 hover:text-blue-900">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button className="text-red-600 hover:text-red-900">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SchoolDashboard;
