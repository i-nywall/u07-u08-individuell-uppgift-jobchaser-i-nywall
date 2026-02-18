create table users (
    id serial primary key,
    username text unique not null,
    password text unique not null,
    email text unique not null,
    created_at timestamp not null default current_timestamp,
    last_login timestamp not null default current_timestamp
);

-- Not sure what exactly should go here
--
create table jobs (
    id serial primary key,
    title text not null,
    created_at timestamp not null default current_timestamp,
    updated_at timestamp not null default current_timestamp
);


create table users_jobs (
    user_id int,
    job_id int,
    primary key (user_id, job_id),
    foreign key (user_id) references users(id),
    foreign key (job_id) references jobs(id)
);

-- Test rows
insert into users (username, password, email) values ('admin', 'admin', 'admin@example.com');
insert into jobs (title) values ('Software Engineer');
insert into users_jobs (user_id, job_id) values (1, 1);
