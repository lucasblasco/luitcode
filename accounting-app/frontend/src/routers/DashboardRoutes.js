import React from "react";
import { Routes, Route } from "react-router-dom";
import { Customer } from "../components/customer/Customer";
import { CustomerForm } from "../components/customer/CustomerForm";
import { FileList } from "../components/file/FileList";
import { UploadFilePanel } from "../components/file/UploadFilePanel";
import { Panel } from "../components/panel/Panel";
import { MainContent } from "../components/ui/MainContent";
import { VoucherList } from "../components/voucher/VoucherList";

export const DashboardRoutes = () => {
  return (
    <MainContent>
      <Routes>
        <Route path="/customers" element={<Customer />} />
        <Route path="/customers/detail" element={<CustomerForm />} />
        <Route path="/vouchers" element={<VoucherList />} />
        <Route path="/files" element={<FileList />} />
        <Route path="/files/upload" element={<UploadFilePanel />} />

        <Route path="/*" element={<Panel />} />
      </Routes>
    </MainContent>
  );
};
