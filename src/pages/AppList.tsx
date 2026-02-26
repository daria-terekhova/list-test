import type { AppData } from "../services"


interface AppListProps {
  list: AppData | null,
  pageNumber: number,
  pageSize: number,
  onPageClick: (page: number) => void
}

export const AppList = ({
  list,
  pageNumber,
  pageSize,
  onPageClick
}: AppListProps) => {
  return (
    <div className="p-2 grow flex flex-col">
      {(list === null) && <div>Loading...</div>}
      {list && <>
        <div className="flex flex-row bg-[#B5E60014] p-4 mb-2">
          <div className="w-1/3">Name</div>
          <div className="w-1/3">Category</div>
          <div className="w-1/3">Connection</div>
        </div>
        <div className="grow shrink overflow-auto">
          <div>
            {list.appRows.map((app, i) => (
              <div className="flex flex-row bg-[#3E3E3E] p-4 mb-2" key={i}>
                <div className="w-1/3">{app.appName}</div>
                <div className="w-1/3">{app.category}</div>
                <div className="w-1/3">{app.appSources.join(', ')}</div>
              </div>
            ))}
          </div>
        </div>
      </>}

      <div className="flex justify-center p-4 bg-[#3E3E3E] gap-2">
          <div onClick={() => onPageClick(pageNumber - 1)}>{"<<"}</div>
          <>
            {/* {[...Array(Math.floor(list?.totalCount ?? 0 / pageSize)).keys()].map(i => 
              <div>{i}</div>
            )} */}
            <div>{pageNumber + 1}</div>
          </>
          <div onClick={() => onPageClick(pageNumber + 1)}>{">>"}</div>
        </div>
    </div>
  )
}