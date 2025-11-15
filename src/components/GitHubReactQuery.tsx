import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import '../styles/GitHub.css';

type Repository = {
  id: number;
  full_name: string;
  html_url: string;
};

function GitHubReactQuery() {
  const getRepositories = async () => {
    const response = await axios.get('https://api.github.com/search/repositories?q=react');
    return response.data.items;
  };

  const { isLoading, isError, data } = useQuery({
    queryKey: ['repositories'],
    queryFn: getRepositories,
    staleTime: 60 * 1000, // 1 minute
  });

  if (isLoading) {
    return (
      <div className="github-container">
        <h2>GitHub React Query Example</h2>
        <div className="github-loading">Loading repositories...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="github-container">
        <h2>GitHub React Query Example</h2>
        <div className="github-error">Error fetching repositories. API rate limit may be exceeded.</div>
      </div>
    );
  }

  return (
    <div className="github-container">
      <h2>GitHub React Query Example</h2>
      <p className="github-info">Repositories with "react" keyword (using React Query)</p>
      
      {data && data.length > 0 ? (
        <div className="github-table-container">
          <table className="github-table">
            <thead>
              <tr>
                <th>Repository Name</th>
                <th>URL</th>
              </tr>
            </thead>
            <tbody>
              {data.map((repo: Repository) => (
                <tr key={repo.id}>
                  <td>{repo.full_name}</td>
                  <td>
                    <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                      {repo.html_url}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="github-no-data">No repositories found</p>
      )}
    </div>
  );
}

export default GitHubReactQuery;

