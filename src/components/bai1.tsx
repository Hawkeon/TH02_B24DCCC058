import { useState } from "react"
import axios from "axios"

export default function Bai1() {  
    interface WeatherData { 
        current_condition: {
            FeelsLikeC: string,
            weatherDesc: { value: string }[]
        }[]
    }

    const [cityName, setCityName] = useState('')
    const [weatherData, setWeatherData] = useState<WeatherData | null>(null)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const URL: string = `https://wttr.in/${cityName}?format=j1` 
    
    async function getWeather() { 
        if (!cityName.trim()) { 
            setError('Vui lòng nhập tên thành phố')
            return
        }
        
        setLoading(true)
        setError('')
        
        try { 
            const response = await axios.get(URL)
            setWeatherData(response.data)
        } 
        catch { 
            setError('Không tìm thấy thành phố. Vui lòng thử lại tên khác')
            setWeatherData(null)
        } finally {
            setLoading(false)
        }
    }

    

    return (
        <div >
            <h2>Bài 1</h2>
            
            <div >
                <input 
                    type="text" 
                    placeholder="Nhập tên thành phố..."
                    onChange={(e) => setCityName(e.target.value)} 
                    value={cityName}
                />
                <button 
                    onClick={getWeather}
                    disabled={loading}
                >
                    {loading ? 'Đang tải...' : 'Lấy thông tin thời tiết'}
                </button>
            </div>

            {error && (
                <div>
                    {error}
                </div>
            )}

            {weatherData && weatherData.current_condition && (
                <div style={{ 
                    border: '1px solid #ddd', 
                    padding: '20px', 
                    borderRadius: '8px',
                    backgroundColor: '#f9f9f9'
                }}>
                    <h3>Thời tiết tại {cityName}</h3>
                    <p><strong>Nhiệt Độ:</strong> {weatherData.current_condition[0].FeelsLikeC}°C</p>
                    <p><strong>Mô tả:</strong> {weatherData.current_condition[0].weatherDesc[0].value}</p>
                </div>
            )}
        </div>
    )
}