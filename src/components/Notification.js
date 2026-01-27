function Notification(){
    return(
        <>
                <div class="position-fixed end-0 p-3" style={{"z-index": 11, "top":"50px"}}>
    <div id="liveToast" class="toast show" role="alert" aria-live="assertive" aria-atomic="true">
        <div class="toast-header">
        <i class="bi bi-bell-fill me-1" style={{"color":"#05b9b3"}}></i>
            <strong class="me-auto">Welcome To GPA Converter!</strong>
            <small class="text-muted">Just now</small>
            <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
        <div class="toast-body">
            Hello, this is a Bootstrap Toast message!
        </div>
    </div>
</div>
        </>
    )
}

export default Notification;