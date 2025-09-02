import axios from "axios";
import * as qs from "qs"
const BaseUrl = "http://localhost:8080/";

class ApiServices {

  getToken() {
    let obj = {
      authorization: sessionStorage.getItem("token")
    }
    return obj
  }

  //user
  login(fromdata) {
    return axios.post(BaseUrl + "api/user/login", fromdata)
  }
updateUserData(data){
return axios.post(BaseUrl + "api/user/update", data,{ headers: this.getToken() });
}

userChangePassword(data){
return axios.post(BaseUrl + "api/user/changePassword", data,{ headers: this.getToken() });
}
  //customer
  register(formdata) {
    return axios.post(BaseUrl + "api/user/register", formdata);
  }

 getsingleCustomer(formdata) {
    return axios.post(BaseUrl + "api/customer/getsingle", qs.stringify(formdata),{ headers: this.getToken() });
  }

  updateCustomerData(data){
    return axios.post(BaseUrl + "api/customer/update",data,{ headers: this.getToken() })
  }

  //organizer
  organizerRegister(formdata) {
    return axios.post(BaseUrl + "api/organizer/registergetsingle", formdata);
  }

  getsingleOrganizer(data){
 return axios.post(BaseUrl + "api/organizer/getsingle", qs.stringify(data),{ headers: this.getToken() });
  }

 updateOrganizerData(data) {
    return axios.post(BaseUrl + "api/organizer/update", data,{ headers: this.getToken() });
  }

  //user
  updateUserStatus(data) {
    return axios.post(BaseUrl + "api/user/updateStatus", data, { headers: this.getToken() });
  }

  getallUsers(data) {
    return axios.post(BaseUrl + "api/user/all", qs.stringify(data), { headers: this.getToken() });
  }

  getsingleUsers(data) {
    return axios.post(BaseUrl + "api/user/single", qs.stringify(data), { headers: this.getToken() });
  }

  //organizers
  getallOrganizers(data) {
    return axios.post(BaseUrl + "api/organizer/all", qs.stringify(data), { headers: this.getToken() });
  }

  updateOrganizerStatus(data) {
    return axios.post(BaseUrl + "api/organizer/updatestatus", data, { headers: this.getToken() });
  }


  //customer
  getallCustometrs(data) {
    return axios.post(BaseUrl + "api/customer/all", qs.stringify(data), { headers: this.getToken() });
  }
  updateCustomerStatus(data) {
    return axios.post(BaseUrl + "api/customer/updateStatus", data, { headers: this.getToken() });
  }


  //category
  addCategory(data) {
    return axios.post(BaseUrl + "admin/category/add", data, { headers: this.getToken() });
  }

  getallCategory(data) {
    return axios.post(BaseUrl + "admin/category/all",qs.stringify(data), { headers: this.getToken() });
  }

  updateCategoryStatus(data) {
    return axios.post(BaseUrl + "admin/category/status",data, { headers: this.getToken() });
  }

  updateCategory(data){
    return axios.post(BaseUrl +"admin/category/update",data,{ headers: this.getToken() })
  }

  getsingleCategory(data){
     return axios.post(BaseUrl +"admin/category/getsingle",qs.stringify(data),{ headers: this.getToken() })

  }

  //drives

  addDrive(data){
    return axios.post(BaseUrl + "organizer/drives/add",data,{ headers: this.getToken() })
  }

  getallDerives(data){
    return axios.post(BaseUrl + "organizer/drives/all",qs.stringify(data), { headers: this.getToken() });
  }

  updateDeriveStatus(data){
     return axios.post(BaseUrl + "organizer/drives/status",data,{ headers: this.getToken() })
  }

  getsingleDrive(data){
     return axios.post(BaseUrl + "organizer/drives/getsingle",qs.stringify(data),{ headers: this.getToken() })
  }

  updateDrives(data){
 return axios.post(BaseUrl + "organizer/drives/update",data,{ headers: this.getToken() })
  }

  updateApprovalStatus(data){
 return axios.post(BaseUrl + "organizer/drives/approvalStatus",data,{ headers: this.getToken() })
  }
  
//campaign
addCompaignData(data){
 return axios.post(BaseUrl + "organizer/campaigns/add",data,{ headers: this.getToken() })
  }

getallCompaignData(data){
 return axios.post(BaseUrl + "organizer/campaigns/getall",qs.stringify(data),{ headers: this.getToken() })
  }
  getsingleCompaignData(data){
 return axios.post(BaseUrl + "organizer/campaigns/getsingle",qs.stringify(data),{ headers: this.getToken() })
  }

  updateCompaignData(data){
 return axios.post(BaseUrl + "organizer/campaigns/update",data,{ headers: this.getToken() })
  }

   updateCompaigStatus(data){
 return axios.post(BaseUrl + "organizer/campaigns/status",data,{ headers: this.getToken() })
  }
  
  payCompaign(data)
  {
return axios.post(BaseUrl + "api/campaigns/pay",data,{ headers: this.getToken() })
  }
updateApproveCampaignStatus(data){
  return axios.post(BaseUrl + "organizer/campaigns/approvalstatus",data,{ headers: this.getToken() })
}



//Request

addRequestData(data){
return axios.post(BaseUrl + "api/request/add",data,{ headers: this.getToken() })
}
getallRequestData(data){
 return axios.post(BaseUrl + "api/request/all",qs.stringify(data),{ headers: this.getToken() })
  }

  updateRequestStatus(data){
return axios.post(BaseUrl + "api/request/updateStatus",data,{ headers: this.getToken() })
}
  
//anouncements

addAnouncementData(data){
return axios.post(BaseUrl + "api/announcement/add",data,{ headers: this.getToken() })
}

getallAnouncementData(data){
 return axios.post(BaseUrl + "api/announcement/all",qs.stringify(data),{ headers: this.getToken() })
  }

getsingleAnouncementData(data){
 return axios.post(BaseUrl + "api/announcement/single",qs.stringify(data),{ headers: this.getToken() })
  }
 updateAnouncementData(data){
return axios.post(BaseUrl + "api/announcement/update",data,{ headers: this.getToken() })
}

updateAnouncementStatus(data){
return axios.post(BaseUrl + "api/announcement/status",data,{ headers: this.getToken() })
}

//donation

getallDonationData(data){
return axios.post(BaseUrl + "api/donation/getall",qs.stringify(data),{ headers: this.getToken() })
}
  
}

export default new ApiServices;