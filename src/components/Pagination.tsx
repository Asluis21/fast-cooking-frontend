import paginationStyle from "./pagination.module.css";

interface PaginationProps{
    currentPage: number,
    totalPages: number
    onPageChange : (page:number) => void
}

export function Pagination({currentPage, totalPages, onPageChange} : PaginationProps){
    
    const elementos: React.JSX.Element[] = [];
        
    for (let page = 1; page < (totalPages + 1); page++) {
        console.log(currentPage == page)
        if((currentPage+1) === page){
            elementos.push(
            <li className={`page-item active ${paginationStyle.activeCustome}`} key={page}>
                <button className={`page-link ${paginationStyle.pagelinkCustome}`} onClick={() => onPageChange(page-1)}>{page}</button>
            </li>);
        }else{
            elementos.push(
            <li className="page-item" key={page}>
                <button className={`page-link ${paginationStyle.pageLinkCustome}`} onClick={() => onPageChange(page-1)}>{page}</button>
            </li>);
        }
    }


    return (
        <nav>
            <ul className={`pagination ${paginationStyle.paginationCustome}`}>
                {elementos}
            </ul>
        </nav>
    )
}