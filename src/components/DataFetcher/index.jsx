import { useEffect, useState } from "react";

function DataFetcher({url, children}){
    const [data, setData]= useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] =useState(null);
    useEffect(() => {
        setLoading(true);
        setError(null);
        fetch(url)
            .then((res) => {
                if(!res.ok) throw new Error("Failed to fetch");
                return res.json();
            })
            .then((data) => {
                setTimeout(() => {
                    setData(data);
                    setLoading(false);
                }, 2000);
            })
            .catch((error) => {
                setError(error.message);
                setLoading(false);
            })
    }, [url])
    return children({data, loading, error})
}
export default DataFetcher;