# Responsive Rules

## Scope

- Khi chỉnh responsive trong session này, mặc định chỉ áp dụng cho breakpoint mobile.
- Desktop/web phải giữ nguyên hành vi và layout hiện tại, trừ khi có yêu cầu rõ ràng.
- Nếu một thay đổi mobile có nguy cơ ảnh hưởng desktop, phải dùng breakpoint class để tách riêng.

## Mobile Controls

- Button trên mobile phải dùng size lớn nhất phù hợp component hiện có để đảm bảo touch target.
- Icon button trên mobile ưu tiên `icon-lg`.
- Không giảm chiều cao button mobile trừ khi user yêu cầu rõ ràng.
- Form thêm toà nhà và thêm phòng trên mobile dùng màn hình mới full-screen, không dùng bottom sheet.
- Form tạo/chi tiết hoá đơn trên mobile dùng màn hình mới full-screen, không dùng bottom sheet.

## Mobile Filters

- Filter trên mobile dùng icon không viền trong card/header.
- Nếu filter đang áp dụng, icon filter có badge xanh brand.
- Filter mobile dùng bottom sheet.
- Bottom sheet mobile dùng `Drawer` của shadcn/Vaul để hỗ trợ bấm ngoài đóng và kéo xuống đóng.
- Header bottom sheet dùng `DrawerHeader` với `text-left`, `DrawerTitle`, và `DrawerDescription` khi cần mô tả ngắn.
- Footer bottom sheet dùng `DrawerFooter` có `border-t`; nếu có 2 action chính thì đặt nằm ngang dạng 2 cột.
- Date picker trên mobile không dùng popover/dropdown; trigger mở bottom sheet con để chọn ngày.
- Nếu filter có nhiều nhóm dữ liệu, sheet chính mở các sheet con đè lên cho từng nhóm.
- Nếu filter chỉ có một nhóm dữ liệu, icon filter mở thẳng sheet chứa danh sách của nhóm đó.
- Sheet lọc có `Xoá lọc` để reset về mặc định và đóng sheet.
- Sheet lọc có `Xong` hoặc `Xác nhận` khi cần commit lựa chọn.

## Mobile Lists

- Danh sách trong card mobile có thể giới hạn số bản ghi để card gọn.
- Khi số bản ghi ít hơn giới hạn, card nên hug theo content, không ép chiều cao cố định.
- `Xem tất cả` trên mobile có thể đặt cuối card.
- Desktop vẫn giữ danh sách đầy đủ, chiều cao cố định và scroll nếu đó là hành vi cũ.
