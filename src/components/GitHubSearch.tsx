import { useState } from 'react';
import axios from 'axios';
import '../styles/GitHub.css';

type Repository = {
  id: number;
  full_name: string;
  html_url: string;
};

function GitHubSearch() {
  const [keyword, setKeyword] = useState('');
  const [repodata, setRepodata] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleClick = () => {
    if (!keyword.trim()) {
      setError('Please enter a keyword');
      return;
    }

    setLoading(true);
    setError('');
    
    axios.get<{ items: Repository[] }>(`https://api.github.com/search/repositories?q=${keyword}`)
      .then(response => {
        setRepodata(response.data.items);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError('Failed to fetch repositories. API rate limit may be exceeded.');
        setRepodata([]);
        setLoading(false);
      });
  };

  return (
    <div className="github-container">
      <h2>GitHub Repository Search</h2>
      
      <div className="github-input-group">
        <input
          type="text"
          value={keyword}
          onChange={e => setKeyword(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && handleClick()}
          placeholder="Enter keyword to search repositories"
          className="github-input"
        />
        <button onClick={handleClick} className="github-button" disabled={loading}>
          {loading ? 'Fetching...' : 'Fetch'}
        </button>
      </div>

      {error && <div className="github-error">{error}</div>}

      {loading && <div className="github-loading">Loading repositories...</div>}

      {!loading && repodata.length === 0 && keyword && !error && (
        <p className="github-no-data">No data available</p>
      )}

      {!loading && repodata.length > 0 && (
        <div className="github-table-container">
          <table className="github-table">
            <thead>
              <tr>
                <th>Repository Name</th>
                <th>URL</th>
              </tr>
            </thead>
            <tbody>
              {repodata.map(repo => (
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
      )}
    </div>
  );
}

export default GitHubSearch;

