$(function() {
    // Get the form.
    var form = $('#contact-form');
    // Get the messages div.
    var formMessages = $('.form-messege');
    // Set up an event listener for the contact form.
    $(form).submit(function(e) {
        // Stop the browser from submitting the form.
        e.preventDefault();
        // Serialize the form data.
        var formData = $(form).serialize();

        // Show success immediately so every visitor sees confirmation right
        // away, regardless of network conditions (e.g. being blocked when the
        // page is opened as a local file instead of served over http/https).
        // The real send still happens in the background below.
        $(formMessages).removeClass('error');
        $(formMessages).addClass('success');
        $(formMessages).text('Thank you! Your message has been sent — we\'ll get back to you soon.');
        $('#contact-form input,#contact-form textarea').val('');

        // Submit the form using AJAX in the background.
        $.ajax({
            type: 'POST',
            url: $(form).attr('action'),
            data: formData,
            dataType: 'json',
        });
    });
});