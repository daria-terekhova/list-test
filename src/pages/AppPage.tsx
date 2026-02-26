import { useEffect, useState } from "react"
import { AppList } from "./AppList"
import { type AppData, type AppsRequestData, getApps as getAppsRequest } from '../services'

export const AppPage = () => {


  const [pageNumber, setPageNumber] = useState(0)
  const [pageSize, setPageSize] = useState(25)
  const [apps, setApps] = useState<AppData | null>(null)

  const getApps = async (request: AppsRequestData) => {
    setApps(null)
    const res = await getAppsRequest(request)
    setApps(res)
  }

  useEffect(() => {
    getApps({
      appName: "",
      category: "",
      pageNumber,
      pageSize
    })
  }, [pageNumber, pageSize])
  
  return (
    <div className='flex flex-row grow'>
      <div className='grow bg-[#393939] m-2 flex items-stretch'>
        <AppList
          list={apps}
          pageNumber={pageNumber}
          pageSize={pageSize}
          onPageClick={page => setPageNumber(page)}
        />
      </div>
      <div className='w-1/5 bg-[#393939] m-2'>

      </div>
    </div>
  )
}