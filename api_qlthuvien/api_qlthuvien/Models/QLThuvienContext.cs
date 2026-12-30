using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata;

namespace api_qlthuvien.Models
{
    public partial class QLThuvienContext : DbContext
    {
        public QLThuvienContext()
        {
        }

        public QLThuvienContext(DbContextOptions<QLThuvienContext> options)
            : base(options)
        {
        }

        public virtual DbSet<Bansach> Bansaches { get; set; } = null!;
        public virtual DbSet<Chitietban> Chitietbans { get; set; } = null!;
        public virtual DbSet<Chitietdonnhap> Chitietdonnhaps { get; set; } = null!;
        public virtual DbSet<Chitietmuon> Chitietmuons { get; set; } = null!;
        public virtual DbSet<Chitietqc> Chitietqcs { get; set; } = null!;
        public virtual DbSet<Chitiettra> Chitiettras { get; set; } = null!;
        public virtual DbSet<Danhmuc> Danhmucs { get; set; } = null!;
        public virtual DbSet<Hotro> Hotros { get; set; } = null!;
        public virtual DbSet<Kesach> Kesaches { get; set; } = null!;
        public virtual DbSet<Lichsumuahang> Lichsumuahangs { get; set; } = null!;
        public virtual DbSet<Loainguoidung> Loainguoidungs { get; set; } = null!;
        public virtual DbSet<Loaisach> Loaisaches { get; set; } = null!;
        public virtual DbSet<Muonsach> Muonsaches { get; set; } = null!;
        public virtual DbSet<Nguoidung> Nguoidungs { get; set; } = null!;
        public virtual DbSet<Nhacungcap> Nhacungcaps { get; set; } = null!;
        public virtual DbSet<Nhapsach> Nhapsaches { get; set; } = null!;
        public virtual DbSet<Nhaxuatban> Nhaxuatbans { get; set; } = null!;
        public virtual DbSet<Phuongthucthanhtoan> Phuongthucthanhtoans { get; set; } = null!;
        public virtual DbSet<Quangcao> Quangcaos { get; set; } = null!;
        public virtual DbSet<Sach> Saches { get; set; } = null!;
        public virtual DbSet<Tacgium> Tacgia { get; set; } = null!;
        public virtual DbSet<Trasach> Trasaches { get; set; } = null!;

        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            if (!optionsBuilder.IsConfigured)
            {
#warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see http://go.microsoft.com/fwlink/?LinkId=723263.
                optionsBuilder.UseSqlServer("Data Source=localhost;Initial Catalog=QLThuvien;Integrated Security=True;Encrypt=False");
            }
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Bansach>(entity =>
            {
                entity.HasKey(e => e.Maban)
                    .HasName("PK__Bansach__0F4157A8B5FC98F4");

                entity.ToTable("Bansach");

                entity.Property(e => e.Maban)
                    .HasMaxLength(15)
                    .HasColumnName("maban");

                entity.Property(e => e.Ghichu)
                    .HasMaxLength(200)
                    .HasColumnName("ghichu");

                entity.Property(e => e.Mapttt)
                    .HasMaxLength(15)
                    .HasColumnName("mapttt");

                entity.Property(e => e.Ngayban)
                    .HasColumnType("datetime")
                    .HasColumnName("ngayban");

                entity.Property(e => e.Thanhtien).HasColumnName("thanhtien");

                entity.Property(e => e.Trthaitt).HasColumnName("trthaitt");

                entity.HasOne(d => d.MaptttNavigation)
                    .WithMany(p => p.Bansaches)
                    .HasForeignKey(d => d.Mapttt)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK__Bansach__mapttt__693CA210");
            });

            modelBuilder.Entity<Chitietban>(entity =>
            {
                entity.HasKey(e => new { e.Masach, e.Maban })
                    .HasName("PK__Chitietb__5406657C2B884345");

                entity.ToTable("Chitietban");

                entity.Property(e => e.Masach)
                    .HasMaxLength(15)
                    .HasColumnName("masach");

                entity.Property(e => e.Maban)
                    .HasMaxLength(15)
                    .HasColumnName("maban");

                entity.Property(e => e.Soluong).HasColumnName("soluong");

                entity.Property(e => e.Tongtien).HasColumnName("tongtien");

                entity.HasOne(d => d.MabanNavigation)
                    .WithMany(p => p.Chitietbans)
                    .HasForeignKey(d => d.Maban)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK__Chitietba__maban__6B24EA82");

                entity.HasOne(d => d.MasachNavigation)
                    .WithMany(p => p.Chitietbans)
                    .HasForeignKey(d => d.Masach)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK__Chitietba__masac__6A30C649");
            });

            modelBuilder.Entity<Chitietdonnhap>(entity =>
            {
                entity.HasKey(e => new { e.Manhap, e.Masach })
                    .HasName("PK__Chitietd__47DE1F8765DC03F1");

                entity.ToTable("Chitietdonnhap");

                entity.Property(e => e.Manhap)
                    .HasMaxLength(15)
                    .HasColumnName("manhap");

                entity.Property(e => e.Masach)
                    .HasMaxLength(15)
                    .HasColumnName("masach");

                entity.Property(e => e.Soluong).HasColumnName("soluong");

                entity.Property(e => e.Tongtien).HasColumnName("tongtien");

                entity.HasOne(d => d.ManhapNavigation)
                    .WithMany(p => p.Chitietdonnhaps)
                    .HasForeignKey(d => d.Manhap)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK__Chitietdo__manha__66603565");

                entity.HasOne(d => d.MasachNavigation)
                    .WithMany(p => p.Chitietdonnhaps)
                    .HasForeignKey(d => d.Masach)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK__Chitietdo__masac__656C112C");
            });

            modelBuilder.Entity<Chitietmuon>(entity =>
            {
                entity.HasKey(e => new { e.Mamuon, e.Masach })
                    .HasName("PK__Chitietm__146B974BBDAB57EA");

                entity.ToTable("Chitietmuon");

                entity.Property(e => e.Mamuon)
                    .HasMaxLength(15)
                    .HasColumnName("mamuon");

                entity.Property(e => e.Masach)
                    .HasMaxLength(15)
                    .HasColumnName("masach");

                entity.Property(e => e.Ngaytra)
                    .HasColumnType("datetime")
                    .HasColumnName("ngaytra");

                entity.Property(e => e.Solangiahan).HasColumnName("solangiahan");

                entity.Property(e => e.Soluong).HasColumnName("soluong");

                entity.Property(e => e.Trangthai).HasColumnName("trangthai");

                entity.Property(e => e.Trangthaitra).HasColumnName("trangthaitra");

                entity.HasOne(d => d.MamuonNavigation)
                    .WithMany(p => p.Chitietmuons)
                    .HasForeignKey(d => d.Mamuon)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK__Chitietmu__mamuo__6E01572D");

                entity.HasOne(d => d.MasachNavigation)
                    .WithMany(p => p.Chitietmuons)
                    .HasForeignKey(d => d.Masach)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK__Chitietmu__masac__6D0D32F4");
            });

            modelBuilder.Entity<Chitietqc>(entity =>
            {
                entity.HasKey(e => new { e.Masach, e.Maqc })
                    .HasName("PK__Chitietq__93506E853D27AFB9");

                entity.ToTable("Chitietqc");

                entity.Property(e => e.Masach)
                    .HasMaxLength(15)
                    .HasColumnName("masach");

                entity.Property(e => e.Maqc)
                    .HasMaxLength(15)
                    .HasColumnName("maqc");

                entity.Property(e => e.Ghichu)
                    .HasMaxLength(50)
                    .HasColumnName("ghichu");

                entity.HasOne(d => d.MaqcNavigation)
                    .WithMany(p => p.Chitietqcs)
                    .HasForeignKey(d => d.Maqc)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK__Chitietqc__maqc__68487DD7");

                entity.HasOne(d => d.MasachNavigation)
                    .WithMany(p => p.Chitietqcs)
                    .HasForeignKey(d => d.Masach)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK__Chitietqc__masac__6754599E");
            });

            modelBuilder.Entity<Chitiettra>(entity =>
            {
                entity.HasKey(e => new { e.Matra, e.Masach })
                    .HasName("PK__Chitiett__68C6F8F406732FC3");

                entity.ToTable("Chitiettra");

                entity.Property(e => e.Matra)
                    .HasMaxLength(15)
                    .HasColumnName("matra");

                entity.Property(e => e.Masach)
                    .HasMaxLength(15)
                    .HasColumnName("masach");

                entity.Property(e => e.Ngaytra)
                    .HasColumnType("datetime")
                    .HasColumnName("ngaytra");

                entity.Property(e => e.Soluong).HasColumnName("soluong");

                entity.Property(e => e.Tinhtrangsach)
                    .HasMaxLength(30)
                    .HasColumnName("tinhtrangsach");

                entity.Property(e => e.Trangthai).HasColumnName("trangthai");

                entity.Property(e => e.Trangthaitra).HasColumnName("trangthaitra");

                entity.HasOne(d => d.MasachNavigation)
                    .WithMany(p => p.Chitiettras)
                    .HasForeignKey(d => d.Masach)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK__Chitiettr__masac__70DDC3D8");

                entity.HasOne(d => d.MatraNavigation)
                    .WithMany(p => p.Chitiettras)
                    .HasForeignKey(d => d.Matra)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK__Chitiettr__matra__71D1E811");
            });

            modelBuilder.Entity<Danhmuc>(entity =>
            {
                entity.HasKey(e => e.Madm)
                    .HasName("PK__Danhmuc__7A21E020ECDE4FA5");

                entity.ToTable("Danhmuc");

                entity.Property(e => e.Madm)
                    .HasMaxLength(15)
                    .HasColumnName("madm");

                entity.Property(e => e.Tendm)
                    .HasMaxLength(45)
                    .HasColumnName("tendm");
            });

            modelBuilder.Entity<Hotro>(entity =>
            {
                entity.HasKey(e => e.Maht)
                    .HasName("PK__Hotro__7A2100AEED3E608A");

                entity.ToTable("Hotro");

                entity.Property(e => e.Maht)
                    .HasMaxLength(15)
                    .HasColumnName("maht");

                entity.Property(e => e.Ghichu)
                    .HasMaxLength(200)
                    .HasColumnName("ghichu");

                entity.Property(e => e.Mand)
                    .HasMaxLength(15)
                    .HasColumnName("mand");

                entity.Property(e => e.Noidung)
                    .HasMaxLength(500)
                    .HasColumnName("noidung");

                entity.Property(e => e.Tieude)
                    .HasMaxLength(200)
                    .HasColumnName("tieude");

                entity.Property(e => e.Tinhtrang).HasColumnName("tinhtrang");

                entity.Property(e => e.Traloi)
                    .HasMaxLength(500)
                    .HasColumnName("traloi");

                entity.HasOne(d => d.MandNavigation)
                    .WithMany(p => p.Hotros)
                    .HasForeignKey(d => d.Mand)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK__Hotro__mand__6FE99F9F");
            });

            modelBuilder.Entity<Kesach>(entity =>
            {
                entity.HasKey(e => e.Makesach)
                    .HasName("PK__Kesach__148C62212A4801F7");

                entity.ToTable("Kesach");

                entity.Property(e => e.Makesach)
                    .HasMaxLength(15)
                    .HasColumnName("makesach");

                entity.Property(e => e.Tenkesach)
                    .HasMaxLength(45)
                    .HasColumnName("tenkesach");
            });

            modelBuilder.Entity<Lichsumuahang>(entity =>
            {
                entity.HasKey(e => e.Mals)
                    .HasName("PK__Lichsumu__7A21A320820481F4");

                entity.ToTable("Lichsumuahang");

                entity.Property(e => e.Mals)
                    .HasMaxLength(15)
                    .HasColumnName("mals");

                entity.Property(e => e.Maban)
                    .HasMaxLength(15)
                    .HasColumnName("maban");

                entity.Property(e => e.Mand)
                    .HasMaxLength(15)
                    .HasColumnName("mand");

                entity.Property(e => e.Ngaymua)
                    .HasColumnType("date")
                    .HasColumnName("ngaymua");

                entity.HasOne(d => d.MabanNavigation)
                    .WithMany(p => p.Lichsumuahangs)
                    .HasForeignKey(d => d.Maban)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK__Lichsumua__maban__2B0A656D");

                entity.HasOne(d => d.MandNavigation)
                    .WithMany(p => p.Lichsumuahangs)
                    .HasForeignKey(d => d.Mand)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK__Lichsumuah__mand__2BFE89A6");
            });

            modelBuilder.Entity<Loainguoidung>(entity =>
            {
                entity.HasKey(e => e.Maloai)
                    .HasName("PK__Loainguo__734B3AEA1E61BBBF");

                entity.ToTable("Loainguoidung");

                entity.Property(e => e.Maloai)
                    .HasMaxLength(15)
                    .HasColumnName("maloai");

                entity.Property(e => e.Ghichu)
                    .HasMaxLength(200)
                    .HasColumnName("ghichu");

                entity.Property(e => e.Sosachtoida).HasColumnName("sosachtoida");

                entity.Property(e => e.Tenloai)
                    .HasMaxLength(45)
                    .HasColumnName("tenloai");
            });

            modelBuilder.Entity<Loaisach>(entity =>
            {
                entity.HasKey(e => e.Maloaisach)
                    .HasName("PK__Loaisach__18DE2FFE872C1FF7");

                entity.ToTable("Loaisach");

                entity.Property(e => e.Maloaisach)
                    .HasMaxLength(15)
                    .HasColumnName("maloaisach");

                entity.Property(e => e.Dangsach).HasColumnName("dangsach");

                entity.Property(e => e.Tenloaisach)
                    .HasMaxLength(50)
                    .HasColumnName("tenloaisach");
            });

            modelBuilder.Entity<Muonsach>(entity =>
            {
                entity.HasKey(e => e.Mamuon)
                    .HasName("PK__Muonsach__6824B04B38F2CEA9");

                entity.ToTable("Muonsach");

                entity.Property(e => e.Mamuon)
                    .HasMaxLength(15)
                    .HasColumnName("mamuon");

                entity.Property(e => e.Ghichu)
                    .HasMaxLength(200)
                    .HasColumnName("ghichu");

                entity.Property(e => e.Mand)
                    .HasMaxLength(15)
                    .HasColumnName("mand");

                entity.Property(e => e.Ngaymuon)
                    .HasColumnType("datetime")
                    .HasColumnName("ngaymuon");

                entity.HasOne(d => d.MandNavigation)
                    .WithMany(p => p.Muonsaches)
                    .HasForeignKey(d => d.Mand)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK__Muonsach__mand__6C190EBB");
            });

            modelBuilder.Entity<Nguoidung>(entity =>
            {
                entity.HasKey(e => e.Mand)
                    .HasName("PK__Nguoidun__7A21B393451ED08F");

                entity.ToTable("Nguoidung");

                entity.Property(e => e.Mand)
                    .HasMaxLength(15)
                    .HasColumnName("mand");

                entity.Property(e => e.Email)
                    .HasMaxLength(100)
                    .HasColumnName("email");

                entity.Property(e => e.Hoivien).HasColumnName("hoivien");

                entity.Property(e => e.Maloai)
                    .HasMaxLength(15)
                    .HasColumnName("maloai");

                entity.Property(e => e.Matkhau)
                    .HasMaxLength(100)
                    .HasColumnName("matkhau");

                entity.Property(e => e.Ngaydkhv)
                    .HasColumnType("date")
                    .HasColumnName("ngaydkhv");

                entity.Property(e => e.Ngayhhhv)
                    .HasColumnType("date")
                    .HasColumnName("ngayhhhv");

                entity.Property(e => e.Tennd)
                    .HasMaxLength(200)
                    .HasColumnName("tennd");

                entity.HasOne(d => d.MaloaiNavigation)
                    .WithMany(p => p.Nguoidungs)
                    .HasForeignKey(d => d.Maloai)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK__Nguoidung__maloa__6EF57B66");
            });

            modelBuilder.Entity<Nhacungcap>(entity =>
            {
                entity.HasKey(e => e.Mancc)
                    .HasName("PK__Nhacungc__0A7AC4351B7C83FD");

                entity.ToTable("Nhacungcap");

                entity.Property(e => e.Mancc)
                    .HasMaxLength(15)
                    .HasColumnName("mancc");

                entity.Property(e => e.Kinhphi).HasColumnName("kinhphi");

                entity.Property(e => e.Tenncc)
                    .HasMaxLength(200)
                    .HasColumnName("tenncc");
            });

            modelBuilder.Entity<Nhapsach>(entity =>
            {
                entity.HasKey(e => e.Manhap)
                    .HasName("PK__Nhapsach__3B9138871021030F");

                entity.ToTable("Nhapsach");

                entity.Property(e => e.Manhap)
                    .HasMaxLength(15)
                    .HasColumnName("manhap");

                entity.Property(e => e.Ghichu)
                    .HasMaxLength(200)
                    .HasColumnName("ghichu");

                entity.Property(e => e.Mancc)
                    .HasMaxLength(15)
                    .HasColumnName("mancc");

                entity.Property(e => e.Ngaynhap)
                    .HasColumnType("datetime")
                    .HasColumnName("ngaynhap");

                entity.Property(e => e.Thanhtien).HasColumnName("thanhtien");

                entity.HasOne(d => d.ManccNavigation)
                    .WithMany(p => p.Nhapsaches)
                    .HasForeignKey(d => d.Mancc)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK__Nhapsach__mancc__6477ECF3");
            });

            modelBuilder.Entity<Nhaxuatban>(entity =>
            {
                entity.HasKey(e => e.Manxb)
                    .HasName("PK__Nhaxuatb__0A7B7E7E17815D48");

                entity.ToTable("Nhaxuatban");

                entity.Property(e => e.Manxb)
                    .HasMaxLength(15)
                    .HasColumnName("manxb");

                entity.Property(e => e.Tennxb)
                    .HasMaxLength(200)
                    .HasColumnName("tennxb");
            });

            modelBuilder.Entity<Phuongthucthanhtoan>(entity =>
            {
                entity.HasKey(e => e.Mapttt)
                    .HasName("PK__Phuongth__6BD3B15306EBC2EC");

                entity.ToTable("Phuongthucthanhtoan");

                entity.Property(e => e.Mapttt)
                    .HasMaxLength(15)
                    .HasColumnName("mapttt");

                entity.Property(e => e.Tenpttt)
                    .HasMaxLength(45)
                    .HasColumnName("tenpttt");
            });

            modelBuilder.Entity<Quangcao>(entity =>
            {
                entity.HasKey(e => e.Maqc)
                    .HasName("PK__Quangcao__7A21E8347775EBD7");

                entity.ToTable("Quangcao");

                entity.Property(e => e.Maqc)
                    .HasMaxLength(15)
                    .HasColumnName("maqc");

                entity.Property(e => e.Hinhanh)
                    .HasMaxLength(200)
                    .HasColumnName("hinhanh");

                entity.Property(e => e.Tenqc)
                    .HasMaxLength(45)
                    .HasColumnName("tenqc");
            });

            modelBuilder.Entity<Sach>(entity =>
            {
                entity.HasKey(e => e.Masach)
                    .HasName("PK__Sach__C4F27006E91310B6");

                entity.ToTable("Sach");

                entity.Property(e => e.Masach)
                    .HasMaxLength(15)
                    .HasColumnName("masach");

                entity.Property(e => e.Biasau)
                    .HasMaxLength(200)
                    .HasColumnName("biasau");

                entity.Property(e => e.Biatrc)
                    .HasMaxLength(200)
                    .HasColumnName("biatrc");

                entity.Property(e => e.Congkhai).HasColumnName("congkhai");

                entity.Property(e => e.Dongia).HasColumnName("dongia");

                entity.Property(e => e.Filesach)
                    .HasMaxLength(200)
                    .HasColumnName("filesach");

                entity.Property(e => e.Ghichu)
                    .HasMaxLength(200)
                    .HasColumnName("ghichu");

                entity.Property(e => e.Isbn)
                    .HasMaxLength(30)
                    .HasColumnName("isbn");

                entity.Property(e => e.Luongton).HasColumnName("luongton");

                entity.Property(e => e.Madm)
                    .HasMaxLength(15)
                    .HasColumnName("madm");

                entity.Property(e => e.Makesach)
                    .HasMaxLength(15)
                    .HasColumnName("makesach");

                entity.Property(e => e.Maloaisach)
                    .HasMaxLength(15)
                    .HasColumnName("maloaisach");

                entity.Property(e => e.Manxb)
                    .HasMaxLength(15)
                    .HasColumnName("manxb");

                entity.Property(e => e.Matg)
                    .HasMaxLength(15)
                    .HasColumnName("matg");

                entity.Property(e => e.Mota)
                    .HasMaxLength(500)
                    .HasColumnName("mota");

                entity.Property(e => e.Ngayph)
                    .HasColumnType("date")
                    .HasColumnName("ngayph");

                entity.Property(e => e.Phathanh).HasColumnName("phathanh");

                entity.Property(e => e.Soluong).HasColumnName("soluong");

                entity.Property(e => e.Tensach)
                    .HasMaxLength(200)
                    .HasColumnName("tensach");

                entity.Property(e => e.Trangthai).HasColumnName("trangthai");

                entity.HasOne(d => d.MadmNavigation)
                    .WithMany(p => p.Saches)
                    .HasForeignKey(d => d.Madm)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK__Sach__madm__619B8048");

                entity.HasOne(d => d.MakesachNavigation)
                    .WithMany(p => p.Saches)
                    .HasForeignKey(d => d.Makesach)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK__Sach__makesach__628FA481");

                entity.HasOne(d => d.MaloaisachNavigation)
                    .WithMany(p => p.Saches)
                    .HasForeignKey(d => d.Maloaisach)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK__Sach__maloaisach__6383C8BA");

                entity.HasOne(d => d.ManxbNavigation)
                    .WithMany(p => p.Saches)
                    .HasForeignKey(d => d.Manxb)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK__Sach__manxb__60A75C0F");

                entity.HasOne(d => d.MatgNavigation)
                    .WithMany(p => p.Saches)
                    .HasForeignKey(d => d.Matg)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK__Sach__matg__5FB337D6");
            });

            modelBuilder.Entity<Tacgium>(entity =>
            {
                entity.HasKey(e => e.Matg)
                    .HasName("PK__Tacgia__7A217E6A1152402A");

                entity.Property(e => e.Matg)
                    .HasMaxLength(15)
                    .HasColumnName("matg");

                entity.Property(e => e.Namsinh)
                    .HasMaxLength(20)
                    .HasColumnName("namsinh");

                entity.Property(e => e.Tentg)
                    .HasMaxLength(45)
                    .HasColumnName("tentg");

                entity.Property(e => e.Thongtin)
                    .HasMaxLength(500)
                    .HasColumnName("thongtin");
            });

            modelBuilder.Entity<Trasach>(entity =>
            {
                entity.HasKey(e => e.Matra)
                    .HasName("PK__Trasach__1489DFF470B9CFA3");

                entity.ToTable("Trasach");

                entity.Property(e => e.Matra)
                    .HasMaxLength(15)
                    .HasColumnName("matra");

                entity.Property(e => e.Soluong).HasColumnName("soluong");
            });

            OnModelCreatingPartial(modelBuilder);
        }

        partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
    }
}
