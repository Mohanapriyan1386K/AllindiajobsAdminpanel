import ConfirmationModal from "./ConfirmationModal";
import Dummy from "../Screen/Modal/Dummy"
import CompanyForm from "../Screen/Companies/CompanyForm";
import JobForm from "../Screen/Jobs/JobForm";
import CategoryForm from "../Screen/Categories/CategoryForm";
import AdminAccountForm from "../Screen/AdminAccounts/AdminAccountForm";
import IndustryForm from "../Screen/Industries/IndustryForm";
import ImagePreviewModal from "./ImagePreviewModal";
import BannerForm from "../Screen/Banners/BannerForm";
import ChangePasswordForm from "../Screen/AdminAccounts/ChangePasswordForm";

const modalRegistry = {
  CONFIRMATION_MODAL: ConfirmationModal,
  DUMMY_MODAL:Dummy,
  COMPANY_FORM: CompanyForm,
  JOB_FORM: JobForm,
  CATEGORY_FORM: CategoryForm,
  ADMIN_ACCOUNT_FORM: AdminAccountForm,
  INDUSTRY_FORM: IndustryForm,
  IMAGE_PREVIEW: ImagePreviewModal,
  BANNER_FORM: BannerForm,
  CHANGE_ADMIN_PASSWORD: ChangePasswordForm,
};

export default modalRegistry;
