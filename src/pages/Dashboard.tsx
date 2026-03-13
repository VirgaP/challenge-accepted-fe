import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useChallenges } from '@/hooks/useChallenges';
import { Layout } from '@/components/Layout';
import { Challenge, ChallengeStatus } from '@/types';
import { formatDate, getRelativeTime } from '@/utils/helpers';

export const Dashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const { challenges, loading } = useChallenges(currentUser?.uid);
  const [activeTab, setActiveTab] = useState<'active' | 'completed' | 'archived'>('active');

  const filteredChallenges = challenges.filter((c) => c.status === activeTab);

  const getChallengeTypeColor = (type: string) => {
    return type === 'solo' ? 'bg-primary-100 text-primary-800' : 'bg-success-100 text-success-800';
  };

  const getChallengeStatusBadge = (challenge: Challenge) => {
    if (challenge.endDate && challenge.endDate < new Date()) {
      return <span className="badge badge-danger">Ended</span>;
    }
    if (challenge.startDate && challenge.startDate > new Date()) {
      return <span className="badge badge-warning">Upcoming</span>;
    }
    return <span className="badge badge-success">Active</span>;
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Challenges</h1>
            <p className="mt-1 text-sm text-gray-600">
              Track your progress and compete with friends
            </p>
          </div>
          <Link
            to="/challenges/new"
            className="mt-4 sm:mt-0 btn-primary inline-flex items-center"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            New Challenge
          </Link>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('active')}
              className={`${
                activeTab === 'active'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
            >
              Active
              <span className="ml-2 py-0.5 px-2 rounded-full bg-gray-100 text-gray-900 text-xs">
                {challenges.filter((c) => c.status === 'active').length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('completed')}
              className={`${
                activeTab === 'completed'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
            >
              Completed
              <span className="ml-2 py-0.5 px-2 rounded-full bg-gray-100 text-gray-900 text-xs">
                {challenges.filter((c) => c.status === 'completed').length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('archived')}
              className={`${
                activeTab === 'archived'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
            >
              Archived
              <span className="ml-2 py-0.5 px-2 rounded-full bg-gray-100 text-gray-900 text-xs">
                {challenges.filter((c) => c.status === 'archived').length}
              </span>
            </button>
          </nav>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredChallenges.length === 0 && (
          <div className="text-center py-12">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No challenges</h3>
            <p className="mt-1 text-sm text-gray-500">
              Get started by creating a new challenge.
            </p>
            <div className="mt-6">
              <Link to="/challenges/new" className="btn-primary">
                Create Challenge
              </Link>
            </div>
          </div>
        )}

        {/* Challenges Grid */}
        {!loading && filteredChallenges.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredChallenges.map((challenge) => (
              <Link
                key={challenge.id}
                to={`/challenges/${challenge.id}`}
                className="card hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {challenge.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {challenge.description}
                    </p>
                  </div>
                  {getChallengeStatusBadge(challenge)}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Type:</span>
                    <span className={`badge ${getChallengeTypeColor(challenge.type)}`}>
                      {challenge.type}
                    </span>
                  </div>

                  {challenge.startDate && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Start:</span>
                      <span className="text-gray-900">
                        {formatDate(challenge.startDate)}
                      </span>
                    </div>
                  )}

                  {challenge.endDate && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">End:</span>
                      <span className="text-gray-900">
                        {getRelativeTime(challenge.endDate)}
                      </span>
                    </div>
                  )}

                  {challenge.prize && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <div className="flex items-center text-sm">
                        <span className="text-yellow-500 mr-2">🏆</span>
                        <span className="text-gray-900 font-medium">
                          {challenge.prize}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200">
                  <span className="text-xs text-gray-500">
                    Created {formatDate(challenge.createdAt)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

// Made with Bob
