import axios from "axios"
import { useEffect, useState } from "react"

interface Article { 
    id: number,
    image_url: string, 
    title: string, 
    summary: string, 
    url: string, 
    published_at: string
}

export default function Bai3() { 
    const [articles, setArticles] = useState<Article[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => { 
        axios.get(`https://api.spaceflightnewsapi.net/v4/articles?limit=10`)
            .then((res) => {
                setArticles(res.data.results)
            })
            .catch(() => {
                setError('Failed to fetch articles')
            })
            .finally(() => {
                setLoading(false)
            })
    }, [])

    if (loading) {
        return <div>Loading...</div>
    }

    if (error) {
        return <div>Error: {error}</div>
    }

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <h2>Tin Tức </h2>
            <div style={{ display: 'grid', gap: '20px' }}>
                {articles.map((article) => (
                    <div 
                        key={article.id}
                        style={{ 
                            border: '1px solid #ddd', 
                            borderRadius: '8px', 
                            padding: '20px',
                            backgroundColor: '#f9f9f9'
                        }}
                    >
                        {article.image_url && (
                            <img 
                                src={article.image_url} 
                                alt={article.title}
                                style={{ 
                                    width: '100%', 
                                    height: '200px', 
                                    objectFit: 'cover',
                                    borderRadius: '4px',
                                    marginBottom: '15px'
                                }}
                            />
                        )}
                        <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>
                            {article.title}
                        </h3>
                        <p style={{ 
                            margin: '0 0 15px 0', 
                            lineHeight: '1.5',
                            color: '#666'
                        }}>
                            {article.summary}
                        </p>
                        <div style={{ 
                            display: 'flex', 
                            justifyContent: 'space-between', 
                            alignItems: 'center',
                            fontSize: '14px',
                            color: '#888'
                        }}>
                            <span>
                                Ngày đăng: {new Date(article.published_at).toLocaleDateString('vi-VN')}
                            </span>
                            <a 
                                href={article.url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                style={{ 
                                    color: '#007bff', 
                                    textDecoration: 'none',
                                    fontWeight: 'bold'
                                }}
                            >
                                Đọc thêm →
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}