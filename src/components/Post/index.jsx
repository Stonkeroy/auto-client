import React from "react";
import { Link } from 'react-router-dom';
import { useDispatch } from "react-redux";
import clsx from "clsx";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Clear";
import EditIcon from "@mui/icons-material/Edit";
import EyeIcon from "@mui/icons-material/RemoveRedEyeOutlined";

import { PostSkeleton } from "./Skeleton";
import { fetchRemoveCar } from "../../redux/slices/cars";

export const Post = ({
  id,
  title,
  createdAt,
  imageUrl,
  user,
  viewsCount,
  price,
  year,
  mileage,
  fuelType,
  transmission,
  bodyType,
  region,
  children,
  isFullPost,
  isLoading,
  isEditable,
}) => {
  const dispatch = useDispatch();

  if (isLoading) {
    return <PostSkeleton />;
  }

  const onClickRemove = () => {
    if (window.confirm('Ви впевнені, що хочете видалити це оголошення?')) {
      dispatch(fetchRemoveCar(id));
    }
  };

  const titleParts = title ? title.split(' ') : [];
  const brand = titleParts[0] || '';
  const modelYear = titleParts.slice(1).join(' ');

  const tags = [
    fuelType,
    transmission,
    bodyType,
  ].filter(Boolean);

  return (
    <div className={clsx("post-root", { "post-root-full": isFullPost })}>

      {/* Edit / Delete buttons */}
      {isEditable && (
        <div className="post-edit-buttons">
          <Link to={`/cars/${id}/edit`}>
            <IconButton size="small" className="post-edit-btn">
              <EditIcon fontSize="small" />
            </IconButton>
          </Link>
          <IconButton size="small" onClick={onClickRemove} className="post-delete-btn">
            <DeleteIcon fontSize="small" />
          </IconButton>
        </div>
      )}

      {/* Image */}
      <div className="post-image-wrap">
        {imageUrl ? (
          <img
            className={clsx("post-image", { "post-image-full": isFullPost })}
            src={imageUrl}
            alt={title}
          />
        ) : (
          <div className="post-no-image">
            <span>🚗</span>
          </div>
        )}

        {year && <div className="post-year-badge">{year} р.</div>}
      </div>

      {/* Body */}
      <div className="post-body">

        {brand && <div className="post-brand">{brand}</div>}

        <h2 className={clsx("post-title", { "post-title-full": isFullPost })}>
          {isFullPost
            ? title
            : <Link to={`/cars/${id}`}>{modelYear || title}</Link>
          }
        </h2>

        {tags.length > 0 && (
          <div className="post-tags">
            {tags.map((tag) => (
              <span key={tag} className="post-tag">{tag}</span>
            ))}
          </div>
        )}

        <div className="post-meta">
          {mileage !== undefined && mileage !== null && (
            <span className="post-meta-item">
              <span className="post-meta-icon">📍</span>
              {Number(mileage).toLocaleString('uk-UA')} км
            </span>
          )}
          {region && (
            <span className="post-meta-item">
              <span className="post-meta-icon">🗺️</span>
              {region}
            </span>
          )}
        </div>

        {children && <div className="post-content">{children}</div>}

        <div className="post-footer">
          <div className="post-price">
            {price ? `${Number(price).toLocaleString('uk-UA')} $` : (
              <span className="post-no-price">Ціна не вказана</span>
            )}
          </div>
          <div className="post-views">
            <EyeIcon style={{ fontSize: 15 }} />
            <span>{viewsCount || 0}</span>
          </div>
        </div>

      </div>
    </div>
  );
};