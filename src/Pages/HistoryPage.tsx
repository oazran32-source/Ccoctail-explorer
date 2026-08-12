import { useEffect, useState } from "react";
import type { HistoryItem } from "../Types/Index";


export default function HistoryPage(){

    const [history, setHistory] = useState<HistoryItem[]>([]);

    useEffect(() => {
        const savedHistory =
          localStorage.getItem("cocktailHistory");
      
        if (savedHistory) {
          const parsedHistory: HistoryItem[] =
            JSON.parse(savedHistory);
      
          setHistory(parsedHistory);
        }
      }, []);


        return (
            <div>
              <h1>History</h1>
          
              <table>
                <thead>
                  <tr>
                    <th>Date & Time</th>
                    <th>Category</th>
                  </tr>
                </thead>
          
                <tbody>
                  {history.map((item, index)=>{
                    return(
                        <tr key={`${item.date}- ${index}`}>
                            <td>{item.date}</td>
                            <td>{item.category}</td>
                        </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          );
    
}