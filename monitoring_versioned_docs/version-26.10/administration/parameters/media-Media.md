---
id: media-Media
title: Media
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Administration", "Parameters", "Images"]} />

Media are images used by the i-Vertix web interface: icons representing hosts, services and other resources in a more
intuitive way, backgrounds for maps, etc. They are organized in directories.

All images are stored in the **/usr/share/centreon/www/img/media** folder of the central server. There are two methods
to add images:

- [upload them manually](#add-images-manually) through the interface (one image or an archive of images),
- copy them into the media folder and [synchronize the media directory](#synchronize-the-media-directory).

## Media list

Navigate to <Breadcrumb crumbs={["Administration", "Parameters", "Images"]} />.

![Media list](../../assets/administration/medias/images-list.png)

- <ImageCounter num={1} disableMargin /> **Media**: search images by name.
- <ImageCounter num={2} disableMargin /> **More actions**: **Delete** the selected images or **Move images** to another directory.
- <ImageCounter num={3} disableMargin /> **Add**: upload new images (see below).
- <ImageCounter num={4} disableMargin /> **Synchronize Media Directory**: imports images copied directly into the media folder.
- <ImageCounter num={5} disableMargin /> Each directory is displayed as a group, followed by
  <ImageCounter num={6} disableMargin /> its images with their name, file path and comment.

The free disk space available for images is displayed next to the buttons.

## Add images manually

1. Navigate to <Breadcrumb crumbs={["Administration", "Parameters", "Images"]} /> and click **Add**.
2. Fill in the form:

   ![Add images](../../assets/administration/medias/images-add-form-blue.png)

   - <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Existing or new directory**: choose an existing directory from the list,
     or type the name of a new directory to create it.
   - <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Image or archive**: select an image, or an archive containing several images
     (maximum file size: 5 MB).
   - <ImageCounter color="#1F5FA8" num={3} disableMargin /> **Comments**: a description of the image.

3. Click **Save**.

## Synchronize the media directory

To import many images at once:

1. Copy your images into the **/usr/share/centreon/www/img/media** folder (the images may be located in sub-folders,
   which become directories).
2. Make sure the user running the web server has read permissions on these images.
3. Navigate to <Breadcrumb crumbs={["Administration", "Parameters", "Images"]} />.
4. Click **Synchronize Media Directory**.

A window lists the imported images:

![Media synchronization](../../assets/administration/medias/dmediasimports.png)

:::tip

Users only see the image directories allowed by their [resource access](../../managing-users-contacts/acl.md#access-filters-on-resources)
(**Image folders** tab).

:::
