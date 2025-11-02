'use client'

import { useState } from 'react'

interface Post {
  id: string
  hook: string
  content: string
  topic: string
  imageUrl: string
  source?: string
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [topic, setTopic] = useState('all')

  const topics = [
    'all',
    'renewable-energy',
    'circular-economy',
    'green-tech',
    'climate-action',
    'sustainable-cities',
    'clean-water',
    'zero-waste'
  ]

  const generateContent = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ topic }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate content')
      }

      const data = await response.json()
      setPosts(prev => [data, ...prev])
    } catch (err) {
      setError('Failed to generate content. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    alert('Copied to clipboard!')
  }

  const downloadImage = (imageUrl: string, id: string) => {
    const link = document.createElement('a')
    link.href = imageUrl
    link.download = `sustainability-post-${id}.jpg`
    link.click()
  }

  return (
    <div className="container">
      <div className="header">
        <h1>🌍 Sustainability Social Agent</h1>
        <p>Discover and share impactful content on sustainability and development</p>
      </div>

      <div className="controls">
        <select
          className="select"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          disabled={loading}
        >
          {topics.map(t => (
            <option key={t} value={t}>
              {t.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
            </option>
          ))}
        </select>

        <button
          className="btn btn-primary"
          onClick={generateContent}
          disabled={loading}
        >
          {loading ? 'Generating...' : '✨ Generate Content'}
        </button>
      </div>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Finding the best sustainability insights...</p>
        </div>
      )}

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      <div className="posts-grid">
        {posts.map((post) => (
          <div key={post.id} className="post-card">
            <img
              src={post.imageUrl}
              alt={post.hook}
              className="post-image"
            />
            <div className="post-content">
              <div className="post-hook">{post.hook}</div>
              <div className="post-text">{post.content}</div>
              <div className="post-meta">
                <span className="post-topic">{post.topic}</span>
                <div className="post-actions">
                  <button
                    className="action-btn"
                    onClick={() => copyToClipboard(`${post.hook}\n\n${post.content}`)}
                  >
                    📋 Copy
                  </button>
                  <button
                    className="action-btn"
                    onClick={() => downloadImage(post.imageUrl, post.id)}
                  >
                    ⬇️ Save
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {posts.length === 0 && !loading && (
        <div style={{textAlign: 'center', color: 'white', fontSize: '1.2rem', marginTop: '3rem'}}>
          Click "Generate Content" to discover sustainability insights
        </div>
      )}
    </div>
  )
}
