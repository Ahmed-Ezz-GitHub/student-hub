import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  getChildrenByParent, 
  getExamResultsByStudent, 
  getBehavioralEvaluationsByStudent,
  getComplaintsAndNotesByStudent,
  getStudentSkillsByStudent
} from '../data/mockData';
import PerformanceChart from './charts/PerformanceChart';
import SubjectPerformanceChart from './charts/SubjectPerformanceChart';
import { 
  TrendingUp, 
  TrendingDown, 
  Award, 
  AlertTriangle, 
  BookOpen, 
  Star,
  User,
  Calendar,
  Target
} from 'lucide-react';

const ParentDashboard = () => {
  const { user } = useAuth();
  const [selectedChild, setSelectedChild] = useState(null);
  const [children, setChildren] = useState([]);
  const [examResults, setExamResults] = useState([]);
  const [behavioralEvaluations, setBehavioralEvaluations] = useState([]);
  const [complaintsAndNotes, setComplaintsAndNotes] = useState([]);
  const [studentSkills, setStudentSkills] = useState([]);

  // Load children data when component mounts
  useEffect(() => {
    if (user?.childrenIds) {
      const childrenData = getChildrenByParent(user.id);
      setChildren(childrenData);
      if (childrenData.length > 0) {
        setSelectedChild(childrenData[0]);
      }
    }
  }, [user]);

  // Load selected child's data
  useEffect(() => {
    if (selectedChild) {
      setExamResults(getExamResultsByStudent(selectedChild.id));
      setBehavioralEvaluations(getBehavioralEvaluationsByStudent(selectedChild.id));
      setComplaintsAndNotes(getComplaintsAndNotesByStudent(selectedChild.id));
      setStudentSkills(getStudentSkillsByStudent(selectedChild.id));
    }
  }, [selectedChild]);

  // Calculate performance statistics
  const calculateAverageScore = () => {
    if (examResults.length === 0) return 0;
    const total = examResults.reduce((sum, result) => sum + result.score, 0);
    return Math.round(total / examResults.length);
  };

  const getStrongSubjects = () => {
    const subjectAverages = {};
    examResults.forEach(result => {
      if (!subjectAverages[result.subject]) {
        subjectAverages[result.subject] = [];
      }
      subjectAverages[result.subject].push(result.score);
    });

    return Object.entries(subjectAverages)
      .map(([subject, scores]) => ({
        subject,
        average: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
      }))
      .filter(item => item.average >= 85)
      .sort((a, b) => b.average - a.average);
  };

  const getWeakSubjects = () => {
    const subjectAverages = {};
    examResults.forEach(result => {
      if (!subjectAverages[result.subject]) {
        subjectAverages[result.subject] = [];
      }
      subjectAverages[result.subject].push(result.score);
    });

    return Object.entries(subjectAverages)
      .map(([subject, scores]) => ({
        subject,
        average: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
      }))
      .filter(item => item.average < 75)
      .sort((a, b) => a.average - b.average);
  };

  // Prepare data for charts
  const preparePerformanceData = () => {
    const data = [];
    const groupedByDate = {};
    
    examResults.forEach(result => {
      if (!groupedByDate[result.date]) {
        groupedByDate[result.date] = { date: result.date };
      }
      groupedByDate[result.date][result.subject.toLowerCase()] = result.score;
    });

    return Object.values(groupedByDate).sort((a, b) => new Date(a.date) - new Date(b.date));
  };

  const prepareSubjectData = () => {
    const subjectData = {};
    examResults.forEach(result => {
      if (!subjectData[result.subject]) {
        subjectData[result.subject] = [];
      }
      subjectData[result.subject].push(result.score);
    });

    return Object.entries(subjectData).map(([subject, scores]) => ({
      subject,
      score: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
      grade: examResults.find(r => r.subject === subject)?.grade || 'N/A'
    }));
  };

  const averageScore = calculateAverageScore();
  const strongSubjects = getStrongSubjects();
  const weakSubjects = getWeakSubjects();
  const performanceData = preparePerformanceData();
  const subjectData = prepareSubjectData();

  if (!selectedChild) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No children found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Child Selector */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <label className="form-label">Select Child</label>
        <select
          value={selectedChild.id}
          onChange={(e) => {
            const child = children.find(c => c.id === parseInt(e.target.value));
            setSelectedChild(child);
          }}
          className="form-input"
        >
          {children.map(child => (
            <option key={child.id} value={child.id}>
              {child.name} - {child.grade}
            </option>
          ))}
        </select>
      </div>

      {/* Student Info Card */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg p-6">
        <div className="flex items-center space-x-4">
          <img
            src={selectedChild.avatar}
            alt={selectedChild.name}
            className="h-16 w-16 rounded-full border-2 border-white"
          />
          <div>
            <h2 className="text-2xl font-bold">{selectedChild.name}</h2>
            <p className="text-primary-100">{selectedChild.grade}</p>
            <p className="text-primary-100">Age: {selectedChild.age}</p>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-primary-100 text-sm">Average Score</p>
              <p className="text-2xl font-bold">{averageScore}%</p>
            </div>
            <Target className="h-8 w-8 text-primary-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-secondary-500 to-secondary-600 text-white rounded-lg p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-secondary-100 text-sm">Strong Subjects</p>
              <p className="text-2xl font-bold">{strongSubjects.length}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-secondary-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-lg p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-100 text-sm">Needs Improvement</p>
              <p className="text-2xl font-bold">{weakSubjects.length}</p>
            </div>
            <TrendingDown className="h-8 w-8 text-amber-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Skills</p>
              <p className="text-2xl font-bold">{studentSkills.length}</p>
            </div>
            <Award className="h-8 w-8 text-purple-200" />
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PerformanceChart 
          data={performanceData} 
          title="Performance Over Time" 
        />
        <SubjectPerformanceChart 
          data={subjectData} 
          title="Subject Performance" 
        />
      </div>

      {/* Recent Exam Results */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <BookOpen className="h-5 w-5 mr-2" />
          Recent Exam Results
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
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
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {examResults.slice(0, 5).map((result) => (
                <tr key={result.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Skills and Strengths */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Star className="h-5 w-5 mr-2 text-yellow-500" />
            Skills & Abilities
          </h3>
          <div className="space-y-3">
            {studentSkills.slice(0, 3).map((skill) => (
              <div key={skill.id} className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className={`h-2 w-2 rounded-full mt-2 ${
                    skill.level === 'Advanced' ? 'bg-green-500' :
                    skill.level === 'Intermediate' ? 'bg-yellow-500' : 'bg-blue-500'
                  }`} />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{skill.skill}</p>
                  <p className="text-sm text-gray-600">{skill.description}</p>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 ${
                    skill.level === 'Advanced' ? 'bg-green-100 text-green-800' :
                    skill.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'
                  }`}>
                    {skill.level}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <AlertTriangle className="h-5 w-5 mr-2 text-amber-500" />
            Recent Notes & Alerts
          </h3>
          <div className="space-y-3">
            {complaintsAndNotes.slice(0, 3).map((item) => (
              <div key={item.id} className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  {item.type === 'complaint' ? (
                    <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
                  ) : (
                    <Calendar className="h-5 w-5 text-blue-500 mt-0.5" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{item.title}</p>
                  <p className="text-sm text-gray-600">{item.content}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {item.teacher} • {new Date(item.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParentDashboard;
