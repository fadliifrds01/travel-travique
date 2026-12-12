
import { useEffect, useState } from "react";

// Mengambil fungsi API untuk mengelola paket wisata
import {
    getTourPackages,
    createTourPackage,
    updateTourPackage,
    deleteTourPackage,
} from "../../api/tourPackageApi";

// Mengambil API untuk mendapatkan daftar destinasi
import { getDestinations } from "../../api/destinationApi";

// Mengambil component khusus manajemen paket wisata
import TourPackageSearch from "../../components/admin/tour-packages/TourPackageSearch";
import TourPackageTable from "../../components/admin/tour-packages/TourPackageTable";
import TourPackageFormModal from "../../components/admin/tour-packages/TourPackageFormModal";
import TourPackageDeleteModal from "../../components/admin/tour-packages/TourPackageDeleteModal";

import Button from "../../components/common/Button";

// Data awal form paket wisata
const initialForm = {
    destination_id: "",
    name: "",
    description: "",
    price: "",
    duration_days: "",
    quota: "",
    image: null,
    is_active: "1",
};

const AdminTourPackages = () => {
    // Menyimpan daftar paket wisata dari backend
    const [packages, setPackages] = useState([]);

    // Menyimpan daftar destinasi untuk pilihan pada form
    const [destinations, setDestinations] = useState([]);

    // Menyimpan nilai input form tambah dan edit
    const [form, setForm] = useState(initialForm);

    // Menyimpan ID paket yang sedang diedit
    const [editingId, setEditingId] = useState(null);

    // Menyimpan kata kunci pencarian
    const [search, setSearch] = useState("");

    // Mengatur status loading dan proses penyimpanan
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);

    // Menyimpan pesan error dan status modal
    const [error, setError] = useState("");
    const [showModal, setShowModal] = useState(false);

    // Menyimpan URL gambar sementara untuk preview
    const [imagePreview, setImagePreview] = useState(null);

    // Menyimpan paket yang dipilih untuk dihapus
    const [deleteTarget, setDeleteTarget] = useState(null);

    // Mengambil ulang daftar paket setelah ada perubahan
    const fetchTourPackages = async () => {
        try {
            const data = await getTourPackages();
            setPackages(data);
        } catch (error) {
            console.error("Gagal mengambil paket wisata:", error);

            setError(
                error.response?.data?.message ||
                "Gagal mengambil data paket wisata."
            );
        }
    };

    // Mengambil data paket dan destinasi ketika halaman pertama kali dibuka
    useEffect(() => {
        let ignore = false;

        const loadData = async () => {
            try {
                // Mengambil paket wisata dan destinasi secara bersamaan
                const [packageData, destinationData] = await Promise.all([
                    getTourPackages(),
                    getDestinations(),
                ]);

                // Memperbarui state jika component masih aktif
                if (!ignore) {
                    setPackages(packageData);
                    setDestinations(destinationData);
                }
            } catch (error) {
                console.error("Gagal mengambil data:", error);

                if (!ignore) {
                    setError(
                        error.response?.data?.message ||
                        "Gagal mengambil data paket wisata."
                    );
                }
            } finally {
                // Menghentikan loading setelah request selesai
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        loadData();

        // Mencegah perubahan state setelah component dilepas
        return () => {
            ignore = true;
        };
    }, []);

    // Membersihkan URL gambar sementara agar tidak terjadi memory leak
    useEffect(() => {
        return () => {
            if (imagePreview) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [imagePreview]);

    // Menangani perubahan nilai input form
    const handleChange = (event) => {
        const { name, value, files } = event.target;

        // Memproses input khusus untuk gambar
        if (name === "image") {
            const file = files[0];

            setForm((previous) => ({
                ...previous,
                image: file || null,
            }));

            setImagePreview(
                file ? URL.createObjectURL(file) : null
            );

            return;
        }

        // Memperbarui nilai input lainnya
        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // Membuka modal untuk menambahkan paket wisata baru
    const handleAdd = () => {
        setForm(initialForm);
        setEditingId(null);
        setImagePreview(null);
        setError("");
        setShowModal(true);
    };

    // Membuka modal edit dengan data paket yang dipilih
    const handleEdit = (packageItem) => {
        setForm({
            destination_id: String(packageItem.destination_id || ""),
            name: packageItem.name || "",
            description: packageItem.description || "",
            price: packageItem.price || "",
            duration_days: packageItem.duration_days || "",
            quota: packageItem.quota || "",
            image: null,
            is_active: packageItem.is_active ? "1" : "0",
        });

        setEditingId(packageItem.id);
        setImagePreview(
            packageItem.image ? getImageUrl(packageItem.image) : null
        );
        setError("");
        setShowModal(true);
    };

    // Menutup modal form dan mengembalikan form ke kondisi awal
    const handleCloseModal = () => {
        if (saving) return;

        setShowModal(false);
        setForm(initialForm);
        setEditingId(null);
        setImagePreview(null);
        setError("");
    };

    // Menyimpan paket wisata baru atau memperbarui paket yang sudah ada
    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            setSaving(true);
            setError("");

            // FormData digunakan untuk mengirim data teks dan gambar
            const formData = new FormData();

            formData.append("destination_id", form.destination_id);
            formData.append("name", form.name);
            formData.append("description", form.description);
            formData.append("price", form.price);
            formData.append("duration_days", form.duration_days);
            formData.append("quota", form.quota);
            formData.append("is_active", form.is_active);

            // Menambahkan gambar jika admin memilih file baru
            if (form.image) {
                formData.append("image", form.image);
            }

            // Memeriksa apakah sedang menambahkan atau mengedit paket
            if (editingId) {
                await updateTourPackage(editingId, formData);
            } else {
                await createTourPackage(formData);
            }

            // Menutup modal setelah penyimpanan berhasil
            setShowModal(false);
            setForm(initialForm);
            setEditingId(null);
            setImagePreview(null);

            // Memuat ulang daftar setelah data berhasil disimpan
            await fetchTourPackages();
        } catch (error) {
            console.error("Gagal menyimpan paket wisata:", error);

            // Mengambil pesan validasi dari Laravel jika tersedia
            const validationErrors = error.response?.data?.errors;

            if (validationErrors) {
                setError(
                    Object.values(validationErrors)
                        .flat()
                        .join(" ")
                );
            } else {
                setError(
                    error.response?.data?.message ||
                    "Gagal menyimpan paket wisata."
                );
            }
        } finally {
            setSaving(false);
        }
    };

    // Membuka modal konfirmasi hapus untuk paket yang dipilih
    const handleDelete = (packageItem) => {
        setDeleteTarget(packageItem);
        setError("");
    };

    // Menghapus paket wisata setelah admin memberikan konfirmasi
    const handleConfirmDelete = async () => {
        if (!deleteTarget) return;

        try {
            setDeleting(true);
            setError("");

            await deleteTourPackage(deleteTarget.id);

            // Menghapus paket dari state setelah API berhasil
            setPackages((previous) =>
                previous.filter(
                    (item) => item.id !== deleteTarget.id
                )
            );

            setDeleteTarget(null);
        } catch (error) {
            console.error("Gagal menghapus paket wisata:", error);

            setError(
                error.response?.data?.message ||
                "Gagal menghapus paket wisata."
            );
        } finally {
            setDeleting(false);
        }
    };

    // Menyaring paket berdasarkan nama paket atau nama destinasi
    const filteredPackages = packages.filter((item) => {
        const keyword = search.toLowerCase();

        return (
            item.name?.toLowerCase().includes(keyword) ||
            item.destination?.name?.toLowerCase().includes(keyword)
        );
    });

    // Mengubah path gambar Laravel menjadi URL yang dapat ditampilkan
    const getImageUrl = (image) => {
        if (!image) return null;

        // Menggunakan URL langsung jika gambar sudah berupa URL lengkap
        if (image.startsWith("http")) {
            return image;
        }

        const baseUrl = (
            import.meta.env.VITE_API_BASE_URL || ""
        ).replace(/\/api\/?$/, "");

        const imagePath = image.replace(/^\/?storage\//, "");

        return `${baseUrl}/storage/${imagePath}`;
    };

    return (
        <div className="space-y-8">

            {/* Heading halaman dan tombol tambah paket wisata */}
            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <p className="mb-2 text-xs font-semibold tracking-wider text-[#525252]">
                        MANAGEMENT
                    </p>

                    <h1 className="text-2xl font-bold tracking-tight text-[#172B3A]">
                        Tour Packages
                    </h1>

                    <p className="mt-2 text-sm text-[#78838B]">
                        Kelola paket wisata yang tersedia di Travique.
                    </p>
                </div>

                <Button
                    variant="primary"
                    onClick={handleAdd}
                >
                    + Tambah Paket
                </Button>

                {/* <button
                    type="button"
                    onClick={handleAdd}
                    className="rounded-lg bg-[#0264D3] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0055B5]"
                >
                    + Tambah Paket
                </button> */}
            </section>

            {/* Menampilkan pesan error di luar modal */}
            {error && !showModal && !deleteTarget && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                    {error}
                </div>
            )}

            {/* Area daftar paket wisata dan pencarian */}
            <section className="overflow-hidden rounded-xl border border-[#E7E5DF] bg-white">

                {/* Header tabel dan component pencarian */}
                <div className="flex flex-col justify-between gap-4 border-b border-[#E7E5DF] p-5 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="font-bold text-[#172B3A]">
                            Daftar Paket Wisata
                        </h2>

                        <p className="mt-1 text-xs text-[#78838B]">
                            Total {packages.length} paket wisata
                        </p>
                    </div>

                    <TourPackageSearch
                        search={search}
                        onSearchChange={setSearch}
                    />
                </div>

                {/* Component tabel untuk menampilkan paket wisata */}
                <TourPackageTable
                    packages={filteredPackages}
                    loading={loading}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    getImageUrl={getImageUrl}
                />
            </section>

            {/* Modal tambah dan edit paket wisata */}
            {showModal && (
                <TourPackageFormModal
                    form={form}
                    destinations={destinations}
                    editingId={editingId}
                    error={error}
                    saving={saving}
                    imagePreview={imagePreview}
                    onChange={handleChange}
                    onSubmit={handleSubmit}
                    onClose={handleCloseModal}
                />
            )}

            {/* Modal konfirmasi penghapusan paket wisata */}
            <TourPackageDeleteModal
                packageItem={deleteTarget}
                deleting={deleting}
                onConfirm={handleConfirmDelete}
                onClose={() => {
                    if (!deleting) {
                        setDeleteTarget(null);
                        setError("");
                    }
                }}
            />

            {/* Menampilkan error jika proses penghapusan gagal */}
            {error && deleteTarget && (
                <div className="fixed bottom-5 right-5 z-[60] max-w-md rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 shadow-lg">
                    {error}
                </div>
            )}
        </div>
    );
};

export default AdminTourPackages;
